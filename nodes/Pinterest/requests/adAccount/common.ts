import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

export function getAdAccountId(this: IExecuteFunctions, itemIndex: number): string {
	const id = (this.getNodeParameter('adAccountId', itemIndex, '') as string).trim();
	if (!/^\d{1,18}$/.test(id)) {
		throw new NodeOperationError(this.getNode(), 'Ad Account ID must contain 1 to 18 digits', {
			itemIndex,
		});
	}
	return id;
}

export function parseJsonBody(
	this: IExecuteFunctions,
	itemIndex: number,
	parameter: string,
	label: string,
): IDataObject {
	const value = this.getNodeParameter(parameter, itemIndex, '') as string | IDataObject;
	if (typeof value === 'object' && value !== null && !Array.isArray(value)) return value;
	if (typeof value !== 'string' || value.trim() === '') {
		throw new NodeOperationError(this.getNode(), `${label} is required`, { itemIndex });
	}
	try {
		const parsed: unknown = JSON.parse(value);
		if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) throw new Error();
		return parsed as IDataObject;
	} catch {
		throw new NodeOperationError(this.getNode(), `${label} must be a valid JSON object`, {
			itemIndex,
		});
	}
}

export function addOptionalQuery(qs: IDataObject, additional: IDataObject, keys: string[]): void {
	for (const key of keys) {
		const value = additional[key];
		if (value !== undefined && value !== '') qs[key] = value;
	}
}
