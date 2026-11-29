import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { getAdAccountId } from './common';

export async function listAdAccountTemplatesRequest(
	this: IExecuteFunctions,
	itemIndex: number,
	bookmark?: string,
): Promise<IHttpRequestOptions> {
	const returnAll = this.getNodeParameter('returnAll', itemIndex, false) as boolean;
	const pageSize = returnAll ? 250 : (this.getNodeParameter('limit', itemIndex, 50) as number);
	if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 250) {
		throw new NodeOperationError(this.getNode(), 'Limit must be an integer between 1 and 250', {
			itemIndex,
		});
	}
	const qs: IDataObject = { page_size: pageSize };
	if (bookmark) qs.bookmark = bookmark;
	return {
		method: 'GET',
		url: `/ad_accounts/${getAdAccountId.call(this, itemIndex)}/templates`,
		qs,
	};
}

export async function createTemplateAnalyticsReportRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const templateId = (this.getNodeParameter('templateId', itemIndex, '') as string).trim();
	if (!/^\d{1,18}$/.test(templateId)) {
		throw new NodeOperationError(this.getNode(), 'Template ID must contain 1 to 18 digits', {
			itemIndex,
		});
	}
	const additional = this.getNodeParameter('additionalFields', itemIndex, {}) as IDataObject;
	const qs: IDataObject = {};
	for (const key of ['start_date', 'end_date', 'granularity']) {
		const value = additional[key];
		if (value !== undefined && value !== '') {
			if (
				(key === 'start_date' || key === 'end_date') &&
				(typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value))
			) {
				throw new NodeOperationError(this.getNode(), `${key} must use YYYY-MM-DD format`, {
					itemIndex,
				});
			}
			qs[key] = value;
		}
	}
	return {
		method: 'POST',
		url: `/ad_accounts/${getAdAccountId.call(this, itemIndex)}/templates/${templateId}/reports`,
		...(Object.keys(qs).length ? { qs } : {}),
	};
}
