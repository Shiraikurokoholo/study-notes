"""Rebuild the offline note index from notes/<category>/<title>.md."""
import json
from pathlib import Path

root = Path(__file__).resolve().parent
folder = root / 'notes'
entries = []
for path in sorted(folder.glob('*/*.md')):
    body = path.read_text(encoding='utf-8').strip()
    title = path.stem
    headings = [line[3:] for line in body.splitlines() if line.startswith('## ')]
    entries.append(dict(id=path.relative_to(folder).with_suffix('').as_posix(),
                        title=title, category=path.parent.name, body=body,
                        desc=' · '.join(headings[:2]) or title))
data = json.dumps(entries, ensure_ascii=False, indent=2)
(root / 'notes.js').write_text('const notes = ' + data + '\n', encoding='utf-8')
