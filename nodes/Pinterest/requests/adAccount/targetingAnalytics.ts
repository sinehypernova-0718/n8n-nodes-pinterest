import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { addOptionalQuery, getAdAccountId } from './common';

function required(this: IExecuteFunctions, i: number, key: string): string {
	const value = (this.getNodeParameter(key, i, '') as string).trim();
	if (!value) throw new NodeOperationError(this.getNode(), `${key} is required`, { itemIndex: i });
	if ((key === 'start_date' || key === 'end_date') && !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
		throw new NodeOperationError(this.getNode(), `${key} must use YYYY-MM-DD format`, {
			itemIndex: i,
		});
	}
	return value;
}

export async function getAdAccountTargetingAnalyticsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const qs: IDataObject = {
		start_date: required.call(this, itemIndex, 'start_date'),
		end_date: required.call(this, itemIndex, 'end_date'),
		targeting_types: required
			.call(this, itemIndex, 'targeting_types')
			.split(',')
			.map((v) => v.trim())
			.filter(Boolean),
		columns: required
			.call(this, itemIndex, 'columns')
			.split(',')
			.map((v) => v.trim())
			.filter(Boolean)
			.join(','),
		granularity: required.call(this, itemIndex, 'granularity'),
	};
	const additional = this.getNodeParameter('additionalFields', itemIndex, {}) as IDataObject;
	addOptionalQuery(qs, additional, [
		'click_window_days',
		'engagement_window_days',
		'view_window_days',
		'conversion_report_time',
		'reporting_timezone',
	]);
	const attributionTypes = additional.attribution_types;
	if (Array.isArray(attributionTypes) && attributionTypes.length > 0) {
		qs.attribution_types = attributionTypes.join(',');
	} else if (typeof attributionTypes === 'string' && attributionTypes !== '') {
		qs.attribution_types = attributionTypes;
	}
	return {
		method: 'GET',
		url: `/ad_accounts/${getAdAccountId.call(this, itemIndex)}/targeting_analytics`,
		qs,
		arrayFormat: 'repeat',
	};
}
