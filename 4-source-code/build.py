import pathlib
pathlib.Path('dist').mkdir(exist_ok=True)
s=pathlib.Path('src')
css=(s/'style.css').read_text()
js='\n'.join((s/f).read_text() for f in ['qr.js','core.js','gl3d.js','lab.js','landing.js','deck.js','pages.js'])
html=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>JalTwin · Smart water filter monitoring</title>
<meta name="description" content="Monitoring, alerts, testing records and a public Water Passport for a low-cost village water filter.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='18' fill='none' stroke='%230B5D73' stroke-width='3'/%3E%3Cpath d='M20 8c4.5 5.8 7.6 9.8 7.6 14.2a7.6 7.6 0 0 1-15.2 0C12.4 17.8 15.5 13.8 20 8z' fill='%23D0643A'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
<style>
{css}
</style>
</head>
<body>
<script>
{js}
</script>
</body>
</html>'''
pathlib.Path('dist/index.html').write_text(html)
pcss=(s/'scroll.css').read_text()
pjs='\n'.join((s/f).read_text() for f in ['core.js','gl3d.js','lab.js','scrolldeck.js'])
pres=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>JalTwin · Group 2 presentation</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
{pcss}
</style>
</head>
<body>
<script>
{pjs}
</script>
</body>
</html>'''
pathlib.Path('dist/presentation.html').write_text(pres)
print(len(html))
