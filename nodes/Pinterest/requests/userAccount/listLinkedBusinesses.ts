import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

const INDUSTRY_VALUES = [
	'Software Development',
	'Information Technology and Services',
	'Internet',
	'E-commerce',
	'Retail',
	'Higher Education',
	'Financial Services',
	'Marketing and Advertising',
] as const;

export async function listLinkedBusinessesRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const additionalFields = this.getNodeParameter('additionalFields', itemIndex, {}) as IDataObject;

	const qs: IDataObject = {};

	const adAccountId = additionalFields.ad_account_id;
	if (typeof adAccountId === 'string' && adAccountId.trim() !== '') {
		const trimmed = adAccountId.trim();
		if (!/^\d+$/.test(trimmed) || trimmed.length > 18) {
			throw new NodeOperationError(
				this.getNode(),
				'Ad Account ID must contain only digits and be at most 18 characters',
				{ itemIndex },
			);
		}
		qs.ad_account_id = trimmed;
	}

	const industry = additionalFields.industry;
	if (typeof industry === 'string' && industry !== '') {
		if (!(INDUSTRY_VALUES as readonly string[]).includes(industry)) {
			throw new NodeOperationError(
				this.getNode(),
				`Industry must be one of: ${INDUSTRY_VALUES.join(', ')}`,
				{ itemIndex },
			);
		}
		qs.industry = industry;
	}

	const companyName = additionalFields.company_name;
	if (typeof companyName === 'string' && companyName !== '') {
		qs.company_name = companyName;
	}

	return {
		method: 'GET',
		url: '/user_account/businesses',
		qs,
		arrayFormat: 'repeat',
	};
}
