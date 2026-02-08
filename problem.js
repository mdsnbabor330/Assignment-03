function newPrice(currentPrice , discount ){
    if(typeof currentPrice!=='number' || typeof discount!=='number' 
    || discount<0 || discount>100){
        return 'Invalid';
    }
    let discountPrice=(currentPrice*discount)/100;
    let afterDiscountPrice=currentPrice-discountPrice;
    return afterDiscountPrice.toFixed(3);
}


function validOtp(otp){
    if(typeof otp!=='string'){
        return 'Invalid';
    }
    else if(otp.startsWith("ph-") && otp.length=== 8){
        return true;
    }
    else{
        return false;
    }
}


function finalScore (omr) {
  if(typeof omr !== 'object'){
    return "Invalid";
  }
  let sum = 0;
  for (let keys in omr) {
    sum += omr[keys];
  }
  if (sum !== 100) {
    return "Invalid";
  }
  let total= (omr.right*1)-(omr.wrong*0.5)+(omr.skip*0);
  return Math.round(total);
}



function gonoVote(array) {
  let ha = 0;
  let na = 0;
  if (!Array.isArray(array)) {
    return "Invalid";
  }
  for (const items of array) {
    if (items.toLowerCase() === "ha") {
      ha++;
    } else if (items.toLowerCase() === "na") {
      na++;
    }
  }
  if (ha > na) {
    return true;
  } else if (ha === na) {
    return "equal";
  } else {
    return false;
  }
}



function analyzeText(str) {
  if (typeof str !== "string" || str.trim() === "") {
    return "Invalid";
  }
  let newStr = str.split(" ");
  let max = "";
  for (let i = 0; i < newStr.length; i++) {
    if (max.length < newStr[i].length) {
      max = newStr[i];
    }
  }
  return {
    longwords: max,
    token: newStr.join("").length,
  };
}