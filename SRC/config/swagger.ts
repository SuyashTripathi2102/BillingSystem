import swaggerJSDoc from 'swagger-jsdoc';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

const options: swaggerJSDoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Subscription Usage API',
            version: '1.0.0',
            description: 'API for recording and querying subscription usage',
        },
        servers: [{ url: 'http://localhost:3000/api' }],
        components: {
            schemas: {
                AddUsageRequest: {
                    type: 'object',
                    required: ['userId', 'action', 'usedUnits'],
                    properties: {
                        userId: { type: 'integer', example: 1 },
                        action: { type: 'string', example: 'api_call' },
                        usedUnits: { type: 'integer', example: 10 },
                    },
                },
                CurrentUsageResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: true },
                        totalUsage: { type: 'integer', example: 150 },
                        remainingUnits: { type: 'integer', example: 850 },
                        activePlan: { type: 'string', example: 'Pro' },
                    },
                },
                BillingSummaryResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: true },
                        totalUsage: { type: 'integer', example: 1200 },
                        monthlyQuota: { type: 'integer', example: 1000 },
                        quota: { type: 'integer', example: 1000 },
                        extraUnits: { type: 'integer', example: 200 },
                        extraCharges: { type: 'number', example: 20.0 },
                        activePlan: { type: 'string', example: 'Pro' },
                    },
                },
                ErrorResponse: {
                    type: 'object',
                    properties: {
                        error: { type: 'string', example: 'Internal server error' },
                    },
                },
            },
        },
    },
    apis: [join(__dirname, '../routes/*.ts')],
};

export const swaggerSpec = swaggerJSDoc(options);
