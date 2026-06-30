let itemCount = 0;

addItem();

function addItem(){

    itemCount++;

    let div = document.createElement("div");

    div.innerHTML = `

    <input
    type="text"
    class="itemName"
    placeholder="Food Item">

    <input
    type="number"
    class="qty"
    placeholder="Qty">

    <input
    type="number"
    class="price"
    placeholder="Price">

    <hr>

    `;

    document
    .getElementById("items")
    .appendChild(div);

}

function saveBill(){

    let customer =
    document.getElementById("customer").value;

    let gst =
    Number(
        document.getElementById("gst").value
    );

    let itemNames =
    document.querySelectorAll(".itemName");

    let qtys =
    document.querySelectorAll(".qty");

    let prices =
    document.querySelectorAll(".price");

    let items = [];

    let subtotal = 0;

    for(let i=0;i<itemNames.length;i++){

        let qty =
        Number(qtys[i].value);

        let price =
        Number(prices[i].value);

        let total =
        qty * price;

        subtotal += total;

        items.push({
            item:itemNames[i].value,
            qty:qty,
            price:price,
            total:total
        });

    }

    let gstAmount =
    subtotal * gst / 100;

    let grandTotal =
    subtotal + gstAmount;

    let bills =
    JSON.parse(
        localStorage.getItem("bills")
    ) || [];

    let billNumber =
    "FSM-" +
    String(bills.length + 1)
    .padStart(4,"0");

    let bill = {

        billNumber,

        customer,

        items,

        subtotal,

        gst,

        gstAmount,

        grandTotal,

        date:
        new Date()
        .toLocaleString()

    };

    bills.push(bill);

    localStorage.setItem(
        "bills",
        JSON.stringify(bills)
    );

    alert(
    "Bill Saved : " +
    billNumber
);

document.getElementById("customer").value = "";

document.getElementById("items").innerHTML = "";

addItem();

loadBills();
loadSummary();
}

function editBill(index){

    let bills =
    JSON.parse(
        localStorage.getItem("bills")
    ) || [];

    let bill = bills[index];

    document.getElementById("customer").value =
    bill.customer;

    document.getElementById("gst").value =
    bill.gst;

    document.getElementById("items").innerHTML = "";

    bill.items.forEach(item => {

        let div =
        document.createElement("div");

        div.innerHTML = `

        <input
        type="text"
        class="itemName"
        value="${item.item}">

        <input
        type="number"
        class="qty"
        value="${item.qty}">

        <input
        type="number"
        class="price"
        value="${item.price}">

        <hr>
        `;

        document
        .getElementById("items")
        .appendChild(div);

    });

    bills.splice(index,1);

    localStorage.setItem(
        "bills",
        JSON.stringify(bills)
    );

}

function exportBills(){

    let bills =
    JSON.parse(
        localStorage.getItem("bills")
    ) || [];

    let csv =
    "Bill Number,Customer,Date,Subtotal,GST Amount,Grand Total\n";

    bills.forEach(bill=>{

        csv +=
        `"${bill.billNumber}",` +
        `"${bill.customer}",` +
        `"${bill.date}",` +
        `${bill.subtotal},` +
        `${bill.gstAmount},` +
        `${bill.grandTotal}\n`;

    });

    let blob =
    new Blob(
        [csv],
        {type:"text/csv"}
    );

    let link =
    document.createElement("a");

    link.href =
    URL.createObjectURL(blob);

    link.download =
    "FoodSalesReport.csv";

    link.click();

}

function loadBills(){

    let bills =
    JSON.parse(
        localStorage.getItem("bills")
    ) || [];

    let html = "";

    bills.forEach((bill)=>{

        html += `

        <div
        style="
        border:1px solid #ccc;
        padding:15px;
        margin-bottom:15px;
        background:white;
        ">

        <h3>
        ${bill.billNumber}
        </h3>

        <b>Customer:</b>
        ${bill.customer}

        <br>

        <b>Date:</b>
        ${bill.date}

        <br><br>

        <b>Items:</b>

        <ul>

        `;

        bill.items.forEach(item=>{

            html += `

            <li>

            ${item.item}

            -

            Qty:
            ${item.qty}

            -

            ₹${item.price}

            =

            ₹${item.total}

            </li>

            `;

        });

        html += `

        </ul>

        <hr>

        <b>Subtotal:</b>
        ₹${bill.subtotal}

        <br>

        <b>GST (${bill.gst}%):</b>
        ₹${bill.gstAmount}

        <br>

        <b>Grand Total:</b>
        ₹${bill.grandTotal}

        <button onclick="editBill(${bills.indexOf(bill)})">
        Edit Bill
        </button>

        <button onclick="deleteBill(${bills.indexOf(bill)})">
        Delete Bill
        </button>

        </div>

        `;

    });

    document
    .getElementById("history")
    .innerHTML = html;

}
function deleteBill(index){

    let confirmDelete =
    confirm(
        "Are you sure you want to delete this bill?"
    );

    if(!confirmDelete){
        return;
    }

    let bills =
    JSON.parse(
        localStorage.getItem("bills")
    ) || [];

    bills.splice(index,1);

    localStorage.setItem(
        "bills",
        JSON.stringify(bills)
    );

    loadBills();
    loadSummary();

}


function searchBills(){

    let text =
    document
    .getElementById("search")
    .value
    .toLowerCase();

    let bills =
    JSON.parse(
        localStorage.getItem("bills")
    ) || [];

    let filtered =
    bills.filter(bill =>

        bill.customer
        .toLowerCase()
        .includes(text)

    );

    let html = "";

    filtered.forEach((bill)=>{

        html += `

        <div
        style="
        border:1px solid #ccc;
        padding:15px;
        margin-bottom:15px;
        background:white;
        ">

        <h3>${bill.billNumber}</h3>

        <b>Customer:</b>
        ${bill.customer}

        <br>

        <b>Date:</b>
        ${bill.date}

        <br><br>

        <b>Grand Total:</b>
        ₹${bill.grandTotal}

        </div>

        `;

    });

    document
    .getElementById("history")
    .innerHTML = html;

}
function loadSummary(){

    let bills =
    JSON.parse(
        localStorage.getItem("bills")
    ) || [];

    let totalSales = 0;
    let totalGST = 0;

    bills.forEach(bill=>{

        totalSales += Number(bill.grandTotal);
        totalGST += Number(bill.gstAmount);

    });

    document
    .getElementById("billCounter")
    .innerHTML =
    "Total Bills Stored : " +
    bills.length;

    document
    .getElementById("summary")
    .innerHTML =

    `
    <h3>Total Bills: ${bills.length}</h3>

    <h3>Total Sales:
    ₹${totalSales.toFixed(2)}</h3>

    <h3>Total GST:
    ₹${totalGST.toFixed(2)}</h3>
    `;

    let customers =
new Set();

bills.forEach(bill=>{

customers.add(bill.customer);

});
}

loadBills();
loadSummary();
function previewBill(){

    let customer =
    document.getElementById("customer").value;

    let gst =
    Number(
        document.getElementById("gst").value
    );

    let itemNames =
    document.querySelectorAll(".itemName");

    let qtys =
    document.querySelectorAll(".qty");

    let prices =
    document.querySelectorAll(".price");

    let subtotal = 0;

    let html = `
    <h3>Customer: ${customer}</h3>
    <ul>
    `;

    for(let i=0;i<itemNames.length;i++){

        let qty =
        Number(qtys[i].value);

        let price =
        Number(prices[i].value);

        let total =
        qty * price;

        subtotal += total;

        html += `
        <li>
        ${itemNames[i].value}
        - Qty ${qty}
        - ₹${price}
        = ₹${total}
        </li>
        `;
    }

    let gstAmount =
    subtotal * gst / 100;

    let grandTotal =
    subtotal + gstAmount;

    html += `
    </ul>

    <hr>

    Subtotal: ₹${subtotal}
    <br>

    GST: ₹${gstAmount}
    <br>

    <b>Grand Total: ₹${grandTotal}</b>
    `;

    document
    .getElementById("preview")
    .innerHTML = html;

}

function filterByDate(){

    let selectedDate =
    document.getElementById("reportDate").value;

    let bills =
    JSON.parse(
        localStorage.getItem("bills")
    ) || [];

    let html = "";

    let total = 0;

    bills.forEach(bill=>{

        let billDate =
        new Date(bill.date);

        let formattedDate =
        billDate.getFullYear() + "-" +
        String(billDate.getMonth()+1).padStart(2,"0") + "-" +
        String(billDate.getDate()).padStart(2,"0");

        if(formattedDate === selectedDate){

            total +=
            Number(bill.grandTotal);

            html += `
            <div
            style="
            border:1px solid #ccc;
            padding:10px;
            margin:10px;
            ">

            <h3>${bill.billNumber}</h3>

            Customer:
            ${bill.customer}

            <br>

            Total:
            ₹${bill.grandTotal}

            </div>
            `;
        }

    });

    html += `

    <hr>

    <h2>
    Daily Total:
    ₹${total}
    </h2>

    `;

    document
    .getElementById("history")
    .innerHTML = html;

}
function printBill(){
window.print();
}
function toggleDarkMode(){

document.body.classList.toggle("dark");

}

function clearBills(){

if(confirm("Delete all bills?")){

localStorage.removeItem("bills");

loadBills();
loadSummary();

}

}