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
	const qs: IDataObject = {};

	const adAccountId = this.getNodeParameter('ad_account_id', itemIndex, '') as string;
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

	const industry = this.getNodeParameter('industry', itemIndex, '') as string;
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

	const companyName = this.getNodeParameter('company_name', itemIndex, '') as string;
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
