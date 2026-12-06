const test=require('node:test');
const assert=require('node:assert/strict');
const {nearestSample,relativeChange}=require('../signal-utils.js');
test('FFT inspection uses actual frequency bins and never invents an interpolated amplitude',()=>{
  const bins=[[0,.1],[1.6276,.5],[3.2552,.2]];
  assert.deepEqual(nearestSample(bins,1.8),[1.6276,.5]);
  assert.deepEqual(nearestSample(bins,-10),bins[0]);
  assert.deepEqual(nearestSample(bins,999),bins[2]);
  assert.equal(nearestSample([],50),null);
  assert.equal(nearestSample(bins,NaN),null);
});
test('RMS comparison handles zero baseline and unavailable data without Infinity or false diagnosis',()=>{
  assert.equal(relativeChange(0,1),null);
  assert.equal(relativeChange(NaN,1),null);
  assert.equal(relativeChange(1,-1),null);
  assert.equal(relativeChange(2,3),50);
  assert.equal(relativeChange(2,1),-50);
  assert.equal(relativeChange(2,2),0);
});

