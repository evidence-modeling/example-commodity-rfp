"""Read a purchase scene without a browser. No platform execution is claimed."""
import json
import sys
from pathlib import Path


def one(rows):
    result, = rows
    return result


def purchase(workspace):
    directory = workspace / '.evidence' / 'acceptance'
    def read(name, kind):
        product = json.loads((directory / name).read_bytes())
        if product['kind'] != kind or set(product) != {'kind', 'source', 'data'}:
            raise ValueError(f'Expected current {kind}')
        return product['data']

    plan = read('interaction-acceptance.json', 'InteractionAcceptancePlan')
    occurrence = {'flowId': 'direct-order', 'occurrenceId': 'direct-order#sign'}
    scene = one(row for row in plan['scenes'] if row['occurrence'] == occurrence)
    obligations = [row for row in plan['clientObligations'] if row['occurrence'] == occurrence]
    if (len(obligations) != len(scene['clientObligationRefs']) or
        {o['clientObligationId'] for o in obligations} != set(scene['clientObligationRefs']) or
        any(o['interactionId'] != scene['interactionId'] for o in obligations)):
        raise ValueError('Mismatched business scene')
    total = one(row for row in obligations if row.get('target') == '/total_amount_minor')
    request = one(row for row in obligations if row['observationKind'] == 'request')
    inputs = {row['fieldRef']: row['value'] for row in scene['inputs']}
    if (inputs != request['expected']['fields'] or
        set(inputs).intersection(request['expected']['forbidden']) or
        total['expected'] != inputs['quantity'] * inputs['unit_price_minor'] or
        total['observer'] != request['observer']):
        raise ValueError('Conflicting purchase requirements')
    return dict(sceneId=scene['sceneId'], interactionId=scene['interactionId'],
                occurrence=occurrence, obligationIds=scene['clientObligationRefs'],
                amountMinor=total['expected'], executed=False)


if __name__ == '__main__':
    print(json.dumps(purchase(Path(sys.argv[1]))))
