const paymentDetails = {
    name: "Vipul Singh",
    amount: 1250.00,
    date: Date.now(), 
    companyName: "Havells India",
    contactNumber: "+919876543213",
    contactEmail: "billing@havellsindia.com",
};

Handlebars.registerHelper('formatDate', function(timestamp) {
    const date = new Date(timestamp);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleString('en-US', { month: 'long' });
    const year = date.getFullYear();
    return `${day} ${month}, ${year}`;
});

Handlebars.registerHelper('formatAmount', function(amount) {
    return ` ₹${amount.toFixed(2)}`;
});

function renderTemplate(){
    const source = document.getElementById('payment-template').innerHTML;
    
    const template = Handlebars.compile(source);
    
    const html = template(paymentDetails);
    
    document.getElementById('payment-container').innerHTML = html;

}
window.onload = renderTemplate;