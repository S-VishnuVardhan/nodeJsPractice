const express = require('express');
const axios = require('axios');

const router = express.Router();

router.get('/', async (req, res) => {
    const token = await axios.post('https://9719f350trial.authentication.us10.hana.ondemand.com/oauth/token?grant_type=client_credentials', {
    }, {
        auth: {
            username: 'sb-e12d0d67-8596-49e4-a12a-394fea57accc!b503006|ans-xsuaa!b673',
            password: '775c37d5-4ebc-4ba2-b62a-83b81ef01849$k2dZF4nnXHKyvrUHLJtcFUmES6IOUUmSqzOIKJb8KaE='
        }
    });
    console.log(`Token is: ${JSON.stringify(token.data)})`);
    const data = await axios.post('https://clm-sl-ans-live-ans-service-api.cfapps.us10.hana.ondemand.com',
        {
            eventType: "NotWorkingExternalRecommendationService",
            eventTimestamp: 1535618178,
            resource: {
                resourceName: "web-shop",
                resourceType: "app",
                tags: {
                    env: "prod"
                }
            },
            severity: "FATAL",
            category: "ALERT",
            subject: "Overloaded external dependency of My Web Shop external dependency",
            body: "External dependency showing recommendations does not respond on time. Stop some clients to reduce the load.",
            tags: {
                
            }
        }, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token.data.access_token}`
            }
        })
    res.send('<h1>Dashboard</h1><p>Welcome to your dashboard!</p>');
});

module.exports = router;