


export const moneyFormat=(priceCents)=>{

let formetMoney=(priceCents/100).toFixed(2).toString();
formetMoney='$'+formetMoney;

return formetMoney;

}   

