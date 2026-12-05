import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

export function getCampaignAdAccountId(this: IExecuteFunctions, itemIndex: number): string {
	const id = (this.getNodeParameter('adAccountId', itemIndex, '') as string).trim();
	if (!/^\d{1,18}$/.test(id)) {
		throw new NodeOperationError(this.getNode(), 'Ad Account ID must contain 1 to 18 digits', {
			itemIndex,
		});
	}
	return id;
}

export function parseCampaignArray(
	this: IExecuteFunctions,
	itemIndex: number,
	operation: 'create' | 'update' | 'delivery estimate',
): IDataObject[] {
	const value = this.getNodeParameter('body', itemIndex, '') as string | unknown[];
	let parsed: unknown = value;
	if (typeof value === 'string') {
		if (!value.trim()) {
			throw new NodeOperationError(this.getNode(), `Campaign ${operation} body is required`, {
				itemIndex,
			});
		}
		try {
			parsed = JSON.parse(value);
		} catch {
			throw new NodeOperationError(
				this.getNode(),
				`Campaign ${operation} body must be valid JSON`,
				{
					itemIndex,
				},
			);
		}
	}
	const maxItems = operation === 'delivery estimate' ? 1 : 30;
	if (!Array.isArray(parsed) || parsed.length < 1 || parsed.length > maxItems) {
		throw new NodeOperationError(
			this.getNode(),
			`Campaign ${operation} body must be a JSON array with 1 to ${maxItems} items`,
			{ itemIndex },
		);
	}
	for (const entry of parsed) {
		if (typeof entry !== 'object' || entry === null || Array.isArray(entry)) {
			throw new NodeOperationError(
				this.getNode(),
				'Each campaign batch item must be a JSON object',
				{
					itemIndex,
				},
			);
		}
		const campaign = entry as IDataObject;
		if (operation === 'create') {
			if (typeof campaign.name !== 'string' || !campaign.name.trim()) {
				throw new NodeOperationError(
					this.getNode(),
					'Each campaign create item must include a name',
					{
						itemIndex,
					},
				);
			}
			if (typeof campaign.objective_type !== 'string' || !campaign.objective_type) {
				throw new NodeOperationError(
					this.getNode(),
					'Each campaign create item must include objective_type',
					{ itemIndex },
				);
			}
		}
		if (
			operation === 'update' &&
			(typeof campaign.id !== 'string' || !/^\d{1,18}$/.test(campaign.id))
		) {
			throw new NodeOperationError(
				this.getNode(),
				'Each campaign update item must include a numeric ID of up to 18 digits',
				{ itemIndex },
			);
		}
		if (operation === 'delivery estimate') {
			if (
				!Array.isArray(campaign.ad_groups) ||
				campaign.ad_groups.length < 1 ||
				campaign.ad_groups.length > 10
			) {
				throw new NodeOperationError(
					this.getNode(),
					'A delivery estimate campaign must include 1 to 10 ad_groups',
					{ itemIndex },
				);
			}
			if (!campaign.budget_duration_type || !campaign.objective_type || !campaign.start_date) {
				throw new NodeOperationError(
					this.getNode(),
					'A delivery estimate campaign requires budget_duration_type, objective_type, and start_date',
					{ itemIndex },
				);
			}
		}
	}
	return parsed as IDataObject[];
}

export function validateAnalyticsDateRange(
	this: IExecuteFunctions,
	itemIndex: number,
	startDate: string,
	endDate: string,
	granularity: string,
): void {
	const start = Date.parse(`${startDate}T00:00:00.000Z`);
	const end = Date.parse(`${endDate}T00:00:00.000Z`);
	const today = Date.parse(`${new Date().toISOString().slice(0, 10)}T00:00:00.000Z`);
	const range = (end - start) / 86_400_000;
	const maxRange = granularity === 'HOUR' ? 3 : 90;
	const maxAge = granularity === 'HOUR' ? 8 : 90;
	if (range < 0 || range > maxRange || start < today - maxAge * 86_400_000 || end > today) {
		throw new NodeOperationError(
			this.getNode(),
			granularity === 'HOUR'
				? 'Hourly analytics must cover at most 3 days within the last 8 days'
				: 'Analytics must cover at most 90 days within the last 90 days',
			{ itemIndex },
		);
	}
}

export function splitRequiredIds(
	this: IExecuteFunctions,
	itemIndex: number,
	key: string,
	maxItems: number,
): string[] {
	const raw = this.getNodeParameter(key, itemIndex, '') as string;
	const values = raw
		.split(',')
		.map((value) => value.trim())
		.filter(Boolean);
	if (
		values.length < 1 ||
		values.length > maxItems ||
		values.some((id) => !/^\d{1,18}$/.test(id))
	) {
		throw new NodeOperationError(
			this.getNode(),
			`${key} must contain 1 to ${maxItems} numeric IDs of up to 18 digits`,
			{ itemIndex },
		);
	}
	return values;
}

export function requiredDate(this: IExecuteFunctions, itemIndex: number, key: string): string {
	const value = (this.getNodeParameter(key, itemIndex, '') as string).trim();
	if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
		throw new NodeOperationError(this.getNode(), `${key} must use YYYY-MM-DD format`, {
			itemIndex,
		});
	}
	const timestamp = Date.parse(`${value}T00:00:00.000Z`);
	if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== value) {
		throw new NodeOperationError(this.getNode(), `${key} must be a valid date`, { itemIndex });
	}
	return value;
}

export function addAnalyticsOptions(
	node: IExecuteFunctions,
	itemIndex: number,
	qs: IDataObject,
	additional: IDataObject,
): void {
	for (const key of [
		'click_window_days',
		'engagement_window_days',
		'view_window_days',
		'conversion_report_time',
		'reporting_timezone',
	]) {
		const value = additional[key];
		if (value !== undefined && value !== '') qs[key] = value;
	}
	if (Array.isArray(additional.attribution_types) && additional.attribution_types.length > 2) {
		throw new NodeOperationError(node.getNode(), 'attribution_types must contain at most 2 values', {
			itemIndex,
		});
	}
	if (Array.isArray(additional.attribution_types) && additional.attribution_types.length) {
		qs.attribution_types = additional.attribution_types.join(',');
	}
}
