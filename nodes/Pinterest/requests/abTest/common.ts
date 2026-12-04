import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

export function getAbTestAdAccountId(this: IExecuteFunctions, itemIndex: number): string {
	const id = (this.getNodeParameter('adAccountId', itemIndex, '') as string).trim();
	if (!/^\d{1,18}$/.test(id)) {
		throw new NodeOperationError(this.getNode(), 'Ad Account ID must contain 1 to 18 digits', {
			itemIndex,
		});
	}
	return id;
}

export function parseAbTestBatchBody(
	this: IExecuteFunctions,
	itemIndex: number,
	operation: 'create' | 'update',
): IDataObject[] {
	const value = this.getNodeParameter('body', itemIndex, '') as string | unknown[];
	let parsed: unknown = value;
	if (typeof value === 'string') {
		if (value.trim() === '') {
			throw new NodeOperationError(this.getNode(), `AB Test ${operation} body is required`, {
				itemIndex,
			});
		}
		try {
			parsed = JSON.parse(value);
		} catch {
			throw new NodeOperationError(this.getNode(), `AB Test ${operation} body must be valid JSON`, {
				itemIndex,
			});
		}
	}
	if (!Array.isArray(parsed) || parsed.length === 0) {
		throw new NodeOperationError(
			this.getNode(),
			`AB Test ${operation} body must be a non-empty JSON array`,
			{
				itemIndex,
			},
		);
	}
	for (const entry of parsed) {
		if (typeof entry !== 'object' || entry === null || Array.isArray(entry)) {
			throw new NodeOperationError(
				this.getNode(),
				'Each AB Test batch item must be a JSON object',
				{
					itemIndex,
				},
			);
		}
		const data = entry as IDataObject;
		if (operation === 'create' && (typeof data.name !== 'string' || data.name.trim() === '')) {
			throw new NodeOperationError(this.getNode(), 'Each AB Test create item must include a name', {
				itemIndex,
			});
		}
		if (operation === 'update' && (typeof data.id !== 'string' || !/^\d+$/.test(data.id))) {
			throw new NodeOperationError(
				this.getNode(),
				'Each AB Test update item must include a numeric ID',
				{
					itemIndex,
				},
			);
		}
	}
	return parsed as IDataObject[];
}
