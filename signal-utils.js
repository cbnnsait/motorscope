(function(root){
  'use strict';
  const utils={
    nearestSample(points,target){
      if(!points.length||!Number.isFinite(target))return null;
      let lo=0,hi=points.length;
      while(lo<hi){const mid=(lo+hi)>>>1;if(points[mid][0]<target)lo=mid+1;else hi=mid}
      if(lo===0)return points[0];if(lo===points.length)return points[lo-1];
      return target-points[lo-1][0]<=points[lo][0]-target?points[lo-1]:points[lo];
    },
    relativeChange(reference,current){
      if(!Number.isFinite(reference)||!Number.isFinite(current)||reference<=0||current<0)return null;
      return (current-reference)/reference*100;
    }
  };
  if(typeof module!=='undefined'&&module.exports)module.exports=utils;
  else root.MotorScopeUtils=Object.freeze(utils);
})(typeof window==='undefined'?globalThis:window);
