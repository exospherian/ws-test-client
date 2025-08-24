import {
  Centrifuge,
  PublicationContext,
  SubscriptionErrorContext,
  SubscriptionState,

} from 'centrifuge';


const client = new Centrifuge('ws://localhost:8000/connection/websocket', { 
    token: 'your_token',
    // debug: true,
    // websocket: ,
});

client.connect();

client.on('message', function(messageCtx) {
    console.log(messageCtx);
});

client.on('connected', function(ctx) {
    console.log(ctx);
    // now client connected to Centrifugo and authenticated.
});


client.on('subscribed', function(ctx) {
    // Called when subscribed to a server-side channel upon Client moving to
    // connected state or during connection lifetime if server sends Subscribe
    // push message.
    console.log('subscribed to server-side channel', ctx.channel);
});

client.on('subscribing', function(ctx) {
    // Called when existing connection lost (Client reconnects) or Client
    // explicitly disconnected. Client continue keeping server-side subscription
    // registry with stream position information where applicable.
    console.log('subscribing to server-side channel', ctx.channel);
});

client.on('unsubscribed', function(ctx) {
    // Called when server sent unsubscribe push or server-side subscription
    // previously existed in SDK registry disappeared upon Client reconnect.
    console.log('unsubscribed from server-side channel', ctx.channel);
});

client.on('publication', function(ctx) {
    // Called when server sends Publication over server-side subscription.
    console.log('publication receive from server-side channel', ctx.channel, ctx.data);
});
