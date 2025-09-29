// prompt and validate
const input = prompt("Enter amount:");
const amount = parseInt(input, 10);

if (isNaN(amount) || amount <= 0) {
  document.body.innerHTML = "<p style='text-align:center;color:red'>Please enter a valid positive number.</p>";
}
else if (amount % 10 !== 0) {
  document.body.innerHTML = "<p style='text-align:center;color:red'>This ATM accepts multipes of 10 only.";
}
else {

  // compute notes using a remainder variable
  let remainder = amount;

  const fiveThousand = Math.floor(remainder / 5000);
  remainder = remainder % 5000;

  const thousand = Math.floor(remainder / 1000);
  remainder = remainder % 1000;

  const fiveHundred = Math.floor(remainder / 500);
  remainder = remainder % 500;

  const hundred = Math.floor(remainder / 100);
  remainder = remainder % 100;

  const fifty = Math.floor(remainder / 50);
  remainder = remainder % 50;

  const ten = Math.floor(remainder / 10);
  remainder = remainder % 10;

  // render result
  document.writeln(`
    <div class="container">
   
    <h1 style='text-align:center;'>ATM Machine</h1>
    <table class="table table-bordered table-info" >
  <tbody>
  <tr>
      <th scope="row">Entered Amount:</th>
      <td>${amount}</td>
      </tr>
    <tr>
    <tr>
      <th scope="row">5K Notes</th>
      <td>${fiveThousand}</td>
      </tr>
    <tr>
      <th scope="row">1K Notes</th>
      <td>${thousand}</td>
      
    </tr>
    <tr>
      <th scope="row">500 Rupee Notes</th>
      <td>${fiveHundred}</td>
    </tr>
     <tr>
      <th scope="row">100 Rupee Notes</th>
      <td>${hundred}</td>
    </tr>
    <tr>
      <th scope="row">50 Rupee Notes</th>
      <td>${fifty}</td>
    </tr>
    <tr>
      <th scope="row">10 Rupee Notes</th>
      <td>${ten}</td>
    </tr>
  </tbody>
</table>
<div>
`)
}
