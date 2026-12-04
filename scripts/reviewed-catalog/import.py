"""从已确认卡片重建静态内容。以审核编号为键，重复执行不追加记录。"""
from pathlib import Path
import json
import re

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
DATA = ROOT / 'src/data/reviewed'
ASSETS = '../../../assets/reviewed/'
outputs = {}


def cards(kind):
    path = ROOT / 'docs/research' / (kind + '_CANDIDATES.md')
    entries = {}
    for key, name, body in re.findall(r'^### (\w+-\d+) · ([^\n]+)\n(.*?)(?=^### |\Z)', path.read_text(), re.M | re.S):
        assert re.findall(r'^- \[[xX]\] (.+)$', body, re.M) == ['确认收录'], key
        number = int(key[3:])
        assert number not in entries, key
        fields = dict(re.findall(r'^- \*\*(.+?)\*\*　(.+)$', body, re.M))
        entries[number] = dict(fields, name=name, review=key)
    return dict(sorted(entries.items()))


def sources(text):
    links = re.findall(r'\[([^\]]+)\]\((https://[^)]+)\)(〔[^〕]+〕|（[^）]+）)?', text)
    return [dict(name=name + note, url=url) for name, url, note in links]


def save(name, records, annotation, imports=''):
    body = json.dumps(records, ensure_ascii=False, indent=2)
    outputs[name + '.ts'] = (imports + '\n// 由 scripts/reviewed-catalog/import.py 按已确认编号生成。\nexport const ' + name + annotation + ' = ' + body + ';\n')


equipment = cards('EQUIPMENT')
exercises = cards('EXERCISE')
assert list(equipment) == list(range(1, 102)) and list(exercises) == list(range(1, 126))
eq_ids = {i: card['项目对照'].split(' · ')[1] if i <= 47 else card['review'].lower() for i, card in equipment.items()}


def options(spec):
    return [[eq_ids[int(n)] for n in alternatives.split(',')] for alternatives in spec.split('+')] if spec != '-' else []


categories = {'绳索设备':'cable','自重支撑设备':'bodyweight','自由重量':'free-weight','训练辅助凳':'support','综合训练架':'rack','有氧设备':'cardio','功能训练工具':'functional','器械附件':'attachment'}
stations = {}
for i, c in equipment.items():
    english, aliases = c['英文／别名'].split(' ／ ', 1)
    stations[eq_ids[i]] = dict(reviewId=c['review'], name=c['name'], englishName=english, aliases=aliases.split('、'),
        category=categories.get(c['分类'], 'machine'), reviewedCategory=c['分类'], description=c['功能'], recognition=c['识别'],
        guide=c['使用与注意'], difference=c['相似器械辨别'], primaryLabel=c['主要肌肉'], secondaryLabel=c['次要参与'],
        supported=c['可做动作'], sources=sources(c['资料']))
save('stationCards', stations, ': Record<string, ReviewedStation>', "import type { ReviewedStation } from './types';\n")

# 精细地图只接入逐卡核对过的区域。笼统、待核实或地图尚不能表达的说明保留原文。
targets = {}
for line in (HERE / 'exercise-regions.txt').read_text().splitlines():
    key, primary, secondary = line.split('|')
    assert key not in targets, key
    targets[key] = (primary.split(), secondary.split())

mapping = dict(line.split() for line in (HERE / 'exercise-equipment.txt').read_text().splitlines())
groups = {'胸部':'chest','背部':'back','肩部':'shoulders','手臂':'biceps','腹部与核心':'core','臀部':'glutes','腿部':'quads','全身综合':'glutes'}
group_overrides = {87:'triceps',88:'forearms',89:'forearms',90:'forearms',105:'hamstrings',106:'hamstrings',108:'inner-thigh',109:'calves',111:'forearms',113:'shoulders',114:'quads',115:'quads',116:'chest',117:'core',121:'back',123:'hamstrings',124:'shoulders'}
lessons = []
existing = {}
for i,c in exercises.items():
    english, aliases = c['英文／别名'].split(' ／ ', 1)
    if i <= 69:
        for key in c['项目对照'].split(' · ')[1].split('、'):
            existing[key] = dict(reviewId=c['review'],classification=c['训练分类'],primaryLabel=c['主要目标'],secondaryLabel=c['次要参与'],start=c['起始姿势'],sources=sources(c['资料']))
        continue
    primary, secondary = targets[c['review']]
    assert primary, c['name']
    lessons.append(dict(id=c['review'].lower(),reviewId=c['review'],classification=c['训练分类'],name=c['name'],aliases=[english,*aliases.split('、')],
        group=group_overrides.get(i,groups[c['训练分类'].split(' · ')[0]]), options=options(mapping[str(i)]), required=c['器械'],
        primaryLabel=c['主要目标'],secondaryLabel=c['次要参与'],primary=primary,secondary=secondary,
        movement=c['主要关节运动'],start=c['起始姿势'],steps=[s.strip() for s in re.split('[；。]',c['动作步骤']) if s.strip()],
        safety=c['安全注意'],mistake=c['常见错误'],breathing=c['呼吸'],difficulty={'入门':'beginner-friendly','基础':'beginner','进阶':'advanced'}[c['难度']],
        sources=sources(c['资料'])))
region_names = dict(re.findall(r"^  \['([^']+)', '([^']+)'", (ROOT/'src/data/anatomy/regions.ts').read_text(), re.M))
for line in (HERE/'equipment-lessons.txt').read_text().splitlines():
    key,relation,name,group,main,secondary,movement,start,steps,mistake=line.split('|')
    gear=options(relation)
    c=stations[gear[0][0]]
    assert key.startswith(c['reviewId'].lower() + '-lesson-'), key
    references = c['sources']
    if name == '站姿器械后束飞鸟':
        references = [*references, dict(name='Panatta · Standing Multi Flight 肩部模式', url='https://www.panattasport.com/en/monolith/standing-multi-flight-2/')]
    lessons.append(dict(id=key,reviewId=c['reviewId'],classification=c['reviewedCategory']+' · '+movement,name=name,aliases=[],group=group,options=gear,
        required=' ＋ '.join('或'.join(stations[n]['name'] for n in g) for g in gear),primaryLabel='、'.join(region_names[r] for r in main.split()) or c['primaryLabel'],
        secondaryLabel='、'.join(region_names[r] for r in secondary.split()) or c['secondaryLabel'],
        primary=main.split(),secondary=secondary.split(),movement=movement,start=start,steps=[steps],safety=c['guide'],mistake=mistake,
        breathing='保持自然呼吸，能持续控制动作后再增加负荷。',difficulty='beginner',sources=references))
save('reviewedLessons', lessons, ': ReviewedLesson[]', "import type { ReviewedLesson } from './types';\n")
save('existingReviews', existing, ': Record<string, ExistingReview>', "import type { ExistingReview } from './types';\n")
# Metro 需要静态资源路径。
images = ['// 由审核资料导入脚本生成，供 Metro 静态打包。','export const stationImages: Record<string, number> = {']
for i in range(48,102):
    key=eq_ids[i]; images.append(f"  '{key}': require('{ASSETS}{key}.jpg'),")
images.extend(['};','','export const lessonImages: Record<string, { start: number; move: number }> = {'])
for l in lessons:
    key=l['id']; images.append(f"  '{key}': {{ start: require('{ASSETS}{key}-start.jpg'), move: require('{ASSETS}{key}-move.jpg') }},")
outputs['images.ts'] = '\n'.join(images)+'\n};\n'
assert len({lesson['id'] for lesson in lessons}) == len(lessons)
for filename, content in outputs.items():
    for asset in re.findall(r"require\('([^']+)'\)", content):
        assert (DATA / asset).is_file(), asset
for filename, content in outputs.items():
    target = DATA / filename
    if not target.exists() or target.read_text() != content:
        staged = target.with_suffix('.tmp')
        staged.write_text(content)
        staged.replace(target)
