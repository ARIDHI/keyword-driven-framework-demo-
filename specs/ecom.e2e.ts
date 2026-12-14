import KeywordEngine from '../keywords/KeywordEngine.js';
import { ecommerceScenario } from '../test-data/scenarios.js';

describe('E-commerce - Keyword Driven Testing', () => {

    it('should execute the e-commerce scenario', async () => {

        for (const step of ecommerceScenario) {

            console.log(`Executing keyword: ${step.keyword}`);

            await KeywordEngine.execute(
                step.keyword,
                ...step.args
            );

        }

    });

});