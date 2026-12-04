import type { INodeProperties } from 'n8n-workflow';

const show = (operation: string) => ({ resource: ['abTest'], operation: [operation] });

export const abTestFields: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['abTest'] } },
		options: [
			{
				name: 'Create AB Test',
				value: 'create',
				description: 'Create an AB test and associate experiment campaigns',
				action: 'Create an AB test',
			},
			{
				name: 'Get AB Test',
				value: 'get',
				description: 'Get AB test data and experiment campaign associations',
				action: 'Get an AB test',
			},
			{
				name: 'List AB Tests',
				value: 'list',
				description: 'List AB tests for an ad account',
				action: 'List AB tests',
			},
			{
				name: 'Update AB Test',
				value: 'update',
				description: 'Update an AB test and its experiment campaign associations',
				action: 'Update an AB test',
			},
		],
		default: 'list',
	},
	{
		displayName: 'Ad Account ID',
		name: 'adAccountId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: {
			show: { resource: ['abTest'], operation: ['create', 'get', 'list', 'update'] },
		},
		description: 'Numeric ID of the ad account (up to 18 digits)',
	},
	// ----------------------------------
	//          abTest:list
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: { show: show('list') },
		description: 'Whether to return all results or only up to a given limit',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 250 },
		default: 50,
		displayOptions: { show: { resource: ['abTest'], operation: ['list'], returnAll: [false] } },
		description: 'Max number of results to return',
	},
	// ----------------------------------
	//         abTest:create
	// ----------------------------------
	{
		displayName: 'AB Tests (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 12 },
		default:
			'[\n  {\n    "name": "",\n    "versions": [\n      { "name": "Control", "campaign_ids": [] },\n      { "name": "Variant", "campaign_ids": [] }\n    ]\n  }\n]',
		required: true,
		displayOptions: { show: show('create') },
		description:
			'Batch array of AB test objects. Each requires name; versions can associate 1 to 10 campaigns per version through campaign_ids.',
	},
	// ----------------------------------
	//           abTest:get
	// ----------------------------------
	{
		displayName: 'AB Test ID',
		name: 'abTestId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('get') },
		description: 'Numeric ID of the AB Test',
	},
	// ----------------------------------
	//         abTest:update
	// ----------------------------------
	{
		displayName: 'AB Tests (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 12 },
		default: '[\n  {\n    "id": "",\n    "name": ""\n  }\n]',
		required: true,
		displayOptions: { show: show('update') },
		description:
			'Batch array of AB test updates. Each item requires a numeric ID; include versions to update campaign associations.',
	},
];
