import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

export function getAdsAdAccountId(this: IExecuteFunctions, itemIndex: number): string {
	const id = (this.getNodeParameter('adAccountId', itemIndex, '') as string).trim();
	if (!/^\d{1,18}$/.test(id)) {
		throw new NodeOperationError(this.getNode(), 'Ad Account ID must contain 1 to 18 digits', {
			itemIndex,
		});
	}
	return id;
}

export function parseAdsJson(
	this: IExecuteFunctions,
	itemIndex: number,
	label: string,
	array = false,
	maxItems = 30,
): IDataObject | IDataObject[] {
	const value = this.getNodeParameter('body', itemIndex, '') as string | unknown;
	let parsed: unknown = value;
	if (typeof value === 'string') {
		if (!value.trim()) {
			throw new NodeOperationError(this.getNode(), `${label} is required`, { itemIndex });
		}
		try {
			parsed = JSON.parse(value);
		} catch {
			throw new NodeOperationError(this.getNode(), `${label} must be valid JSON`, { itemIndex });
		}
	}
	if (array) {
		if (!Array.isArray(parsed) || parsed.length < 1 || parsed.length > maxItems) {
			throw new NodeOperationError(
				this.getNode(),
				`${label} must be a JSON array with 1 to ${maxItems} items`,
				{ itemIndex },
			);
		}
		if (
			parsed.some((entry) => typeof entry !== 'object' || entry === null || Array.isArray(entry))
		) {
			throw new NodeOperationError(this.getNode(), `Each item in ${label} must be a JSON object`, {
				itemIndex,
			});
		}
		return parsed as IDataObject[];
	}
	if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
		throw new NodeOperationError(this.getNode(), `${label} must be a JSON object`, { itemIndex });
	}
	return parsed as IDataObject;
}

export function splitAdsIds(
	this: IExecuteFunctions,
	itemIndex: number,
	parameter: string,
	maxItems: number,
	required = false,
): string[] | undefined {
	const raw = this.getNodeParameter(parameter, itemIndex, '') as string;
	if (!raw.trim() && !required) return undefined;
	const ids = raw
		.split(',')
		.map((id) => id.trim())
		.filter(Boolean);
	if (!ids.length || ids.length > maxItems || ids.some((id) => !/^\d{1,18}$/.test(id))) {
		throw new NodeOperationError(
			this.getNode(),
			`${parameter} must contain 1 to ${maxItems} numeric IDs of up to 18 digits`,
			{ itemIndex },
		);
	}
	return ids;
}
