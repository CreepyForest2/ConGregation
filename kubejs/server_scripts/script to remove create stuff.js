ServerEvents.recipes(event => {
event.remove({ type: 'create:cutting' });
event.remove({ type: 'create:block_cutting' });
event.remove({ type: 'create:milling' });
event.remove({ type: 'create:crushing' });
event.remove({ type: 'create:fan_blasting' });
});