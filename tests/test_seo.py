"""SEO checks against the built site in out/.

Run `npm run build` first, then `python -m unittest discover -s tests`
(or `npm run test:seo`, which does both).
"""
import json
import re
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.robotparser import RobotFileParser

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'out'
SITE = 'https://balee.web.id'


def read(path):
    return (OUT / path).read_text(encoding='utf-8')


def json_ld(html):
    return [json.loads(block) for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)]


@unittest.skipUnless((OUT / 'index.html').is_file(), 'out/ not built: run `npm run build` first')
class SEOTests(unittest.TestCase):
    def setUp(self):
        self.html = read('index.html')
        self.data = json.loads((ROOT / 'data.json').read_text(encoding='utf-8'))

    def test_canonical_and_identity(self):
        self.assertIn(f'<link rel="canonical" href="{SITE}/"', self.html)
        self.assertNotIn('iqbalbayhaqi.com', self.html)
        self.assertNotIn('iqbalbayhaqi.com', json.dumps(self.data))
        self.assertEqual(self.data['seo']['siteUrl'], SITE)
        self.assertEqual(self.data['seo']['ogImage'], f'{SITE}/assets/img/photo_profile.png')
        self.assertEqual(self.data['profile']['name'], 'Iqbal Baihaqi Abdullah')
        self.assertEqual(re.search(r'<title>(.*?)</title>', self.html).group(1), self.data['seo']['title'])
        self.assertIn(self.data['profile']['heroDescription'], self.html)
        self.assertIn(self.data['profile']['bio'], self.html)

    def test_accessible_headings(self):
        self.assertEqual(len(re.findall(r'<h1\b', self.html)), 1)
        ids = set(re.findall(r'\bid="([^"]+)"', self.html))
        for reference in re.findall(r'aria-labelledby="([^"]+)"', self.html):
            for identifier in reference.split():
                self.assertIn(identifier, ids)

    def test_structured_data(self):
        graph = next(block['@graph'] for block in json_ld(self.html) if '@graph' in block)
        person = next(x for x in graph if x['@type'] == 'Person')
        self.assertEqual(person['jobTitle'], 'Software Engineer')
        self.assertEqual(person['worksFor']['name'], 'PT XLSMART Telecom Sejahtera Tbk')
        self.assertEqual(person['url'], f'{SITE}/')
        for node in graph:
            self.assertNotIn('estimatedSalary', json.dumps(node))

    def test_sitemap_and_crawl_resources(self):
        tree = ET.parse(OUT / 'sitemap.xml')
        urls = [x.text for x in tree.findall('{*}url/{*}loc')]
        self.assertEqual(urls[0], f'{SITE}/')
        self.assertIn(f'{SITE}/games/', urls)
        projects = [u for u in urls if '/project/' in u]
        self.assertEqual(len(projects), len(self.data['portfolio']))
        for url in projects:
            self.assertRegex(url, rf'^{re.escape(SITE)}/project/[a-z0-9-]+/$')
            self.assertTrue((OUT / url[len(SITE) + 1:] / 'index.html').is_file(), url)

        robots = RobotFileParser()
        robots.parse(read('robots.txt').splitlines())
        for bot in ['Googlebot', 'Bingbot', 'DuckDuckBot', 'Slurp', 'YandexBot', 'ExampleBot']:
            for path in ['/', '/data.json', '/project/komikhub/', '/_next/static/']:
                self.assertTrue(robots.can_fetch(bot, SITE + path))

        image = re.search(rf'property="og:image" content="{re.escape(SITE)}/([^"]+)"', self.html).group(1)
        self.assertTrue((OUT / image).is_file())

    def test_project_pages(self):
        page = read('project/komikhub/index.html')
        self.assertIn(f'<link rel="canonical" href="{SITE}/project/komikhub/"', page)
        self.assertEqual(len(re.findall(r'<h1\b', page)), 1)
        work = next(block for block in json_ld(page) if block.get('@type') == 'CreativeWork')
        self.assertEqual(work['name'], 'KomikHub')
        self.assertEqual(work['creator']['@id'], f'{SITE}/#person')

    def test_games_page(self):
        page = read('games/index.html')
        self.assertIn(f'<link rel="canonical" href="{SITE}/games/"', page)
        self.assertEqual(len(re.findall(r'<h1\b', page)), 1)
        games = [p for p in self.data['portfolio'] if 'game' in p['category']]
        collection = next(block for block in json_ld(page) if block.get('@type') == 'CollectionPage')
        self.assertEqual([i['name'] for i in collection['mainEntity']['itemListElement']], [g['title'] for g in sorted(
            games, key=lambda g: (not g.get('featured'), -int(g['year'])))])
        for game in games:
            self.assertIn(game['title'], page)
        self.assertIn('href="/games/"', self.html)

    def test_creator_videos(self):
        for project in self.data['portfolio']:
            videos = project.get('videos') or []
            if not videos:
                continue
            slug = re.sub(r'[^a-z0-9]+', '-', re.sub(r"['\u2019]", '', (project.get('slug') or project['title']).lower())).strip('-')
            page = read(f'project/{slug}/index.html')
            self.assertEqual(len(re.findall(r'data-youtube-modal="', page)), len(videos))
            work = next(block for block in json_ld(page) if block.get('@type') == 'CreativeWork')
            self.assertEqual([v['url'][-11:] for v in work['subjectOf']], [v['youtubeId'] for v in videos])
            for video in videos:
                if video.get('thumbnail'):
                    self.assertTrue((OUT / video['thumbnail']).is_file(), video['thumbnail'])


if __name__ == '__main__':
    unittest.main()
