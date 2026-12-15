/* Rating display and private comments. Level and credit calculations stay in Code.gs unchanged. */
function reputationIndex_(orders,ratings){
  const out={},seen={};
  const item=id=>out[String(id)]||(out[String(id)]={stars:0,hasRatings:false,orderCount:0,_sum:0,_votes:0});
  orders.forEach(o=>{if(!['Delivered','Returned'].includes(String(o.Status)))return;[o.MerchantID,o.CourierID].concat(String(o.Status)==='Returned'&&o.ReturnCarrierID&&o.ReturnCarrierID!==o.CourierID&&returnTransferCommitted_(o)?[o.ReturnCarrierID]:[]).filter(Boolean).forEach(id=>item(id).orderCount++);});
  ratings.slice().sort((a,b)=>String(a.CreatedAt).localeCompare(String(b.CreatedAt))).forEach((r,i)=>{
    const stars=Number(r.Stars);if(!r.TargetID||!Number.isInteger(stars)||stars<1||stars>5)return;
    const key=r.OrderID&&r.RaterID?[r.OrderID,r.RaterID,r.TargetID].join('|'):'legacy|'+(r.RatingID||i);
    if(seen[key])return;seen[key]=true;const x=item(r.TargetID);x._sum+=stars;x._votes++;
  });
  Object.keys(out).forEach(id=>{const x=out[id];x.hasRatings=x._votes>0;x.stars=x._votes?Math.round(x._sum/x._votes*100)/100:0;delete x._sum;delete x._votes;});return out;
}
function reputationFor_(index,id){return index[String(id)]||{stars:0,hasRatings:false,orderCount:0};}
function ratingCommentRows_(rows,targetID){return rows.filter(r=>String(r.TargetID)===String(targetID)&&['merchant','personal'].includes(String(r.RaterRole))&&String(r.Comment||'').trim()).sort((a,b)=>String(b.CreatedAt).localeCompare(String(a.CreatedAt))).map(r=>({stars:Number(r.Stars),comment:String(r.Comment),createdAt:r.CreatedAt}));}
function adminPanelGetRatingComments(data){
  authRequireSession_((data||{}).token,'admin');const users=usersById_();
  const comments=readTable_(APP.SHEETS.RATINGS).filter(r=>['merchant','personal'].includes(String(r.RaterRole))&&String(r.Comment||'').trim()).sort((a,b)=>String(b.CreatedAt).localeCompare(String(a.CreatedAt))).map(r=>({stars:Number(r.Stars),comment:String(r.Comment),createdAt:r.CreatedAt,orderID:String(r.OrderID||''),targetName:String((users[String(r.TargetID)]||{}).Name||'')}));
  return {success:true,comments:comments};
}
function ratingCommentColumnsState_(){adminGuard_();const sheet=getDB_().getSheetByName(APP.SHEETS.RATINGS);if(!sheet)throw new Error('شيت Ratings غير موجود. لم يتم تغيير أي شيء.');const lastCol=sheet.getLastColumn(),headers=lastCol?sheet.getRange(1,1,1,lastCol).getValues()[0].map(String):[];return {sheet:sheet,lastCol:lastCol,missing:headers.includes('Comment')?[]:['Comment']};}
function migrateRatingCommentColumns(){adminGuard_();return withLock_(()=>{const s=ratingCommentColumnsState_();if(s.missing.length)s.sheet.getRange(1,s.lastCol+1,1,1).setValues([s.missing]).setBackground('#000000').setFontColor('#FFFFFF').setFontWeight('bold');Logger.log(JSON.stringify({addedHeaders:s.missing,dataRowsChanged:0}));});}

function previewApprovedInterfaceColumns(){adminGuard_();const a=returnHandoffColumnsState_(),b=ratingCommentColumnsState_();Logger.log(JSON.stringify({Orders:a.missing,Ratings:b.missing,dataRowsChanged:0}));}
