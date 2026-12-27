import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

export function getAdGroupAdAccountId(this: IExecuteFunctions, itemIndex: number): string {
	const id = (this.getNodeParameter('adAccountId', itemIndex, '') as string).trim();
	if (!/^\d{1,18}$/.test(id)) {
		throw new NodeOperationError(this.getNode(), 'Ad Account ID must contain 1 to 18 digits', {
			itemIndex,
		});
	}
	return id;
}

export function getAdGroupId(this: IExecuteFunctions, itemIndex: number): string {
	const id = (this.getNodeParameter('adGroupId', itemIndex, '') as string).trim();
	if (!/^\d{1,18}$/.test(id)) {
		throw new NodeOperationError(this.getNode(), 'Ad Group ID must contain 1 to 18 digits', {
			itemIndex,
		});
	}
	return id;
}

export function parseAdGroupJson(
	this: IExecuteFunctions,
	itemIndex: number,
	label: string,
	array = false,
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
		if (!Array.isArray(parsed) || parsed.length < 1 || parsed.length > 30) {
			throw new NodeOperationError(
				this.getNode(),
				`${label} must be a JSON array with 1 to 30 items`,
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
		for (const entry of parsed as IDataObject[]) {
			if (label.includes('create')) {
				if (typeof entry.name !== 'string' || !entry.name.trim()) {
					throw new NodeOperationError(
						this.getNode(),
						'Each ad group create item requires a name',
						{
							itemIndex,
						},
					);
				}
				if (typeof entry.campaign_id !== 'string' || !/^(C)?\d+$/.test(entry.campaign_id)) {
					throw new NodeOperationError(
						this.getNode(),
						'Each ad group create item requires a valid campaign_id',
						{ itemIndex },
					);
				}
				if (typeof entry.billable_event !== 'string' || !entry.billable_event) {
					throw new NodeOperationError(
						this.getNode(),
						'Each ad group create item requires billable_event',
						{ itemIndex },
					);
				}
			} else if (typeof entry.id !== 'string' || !/^\d{1,18}$/.test(entry.id)) {
				throw new NodeOperationError(
					this.getNode(),
					'Each ad group update item requires a numeric id of up to 18 digits',
					{ itemIndex },
				);
			}
		}
		return parsed as IDataObject[];
	}
	if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
		throw new NodeOperationError(this.getNode(), `${label} must be a JSON object`, { itemIndex });
	}
	return parsed as IDataObject;
}
