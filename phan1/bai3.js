const orders = [
    {id:1, price:100},
    {id:2, price:200},
    {id:3, price:150}
   ];
   
   function calculateRevenue(orders){
   
     const total = orders.reduce((sum, order) => sum + order.price, 0);
   
     const average = total / orders.length;
   
     return {
       total: total,
       average: average
     };
   
   }
   
   function showRevenue(){
   
     const result = calculateRevenue(orders);
   
     const list = document.getElementById("result");
   
     list.innerHTML = "";
   
     const li1 = document.createElement("li");
     li1.innerHTML = `Total revenue: ${result.total}`;
   
     const li2 = document.createElement("li");
     li2.innerHTML = `Average price: ${result.average}`;
   
     list.appendChild(li1);
     list.appendChild(li2);
   
   }