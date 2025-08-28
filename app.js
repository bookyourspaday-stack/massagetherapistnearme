
function handleBooking(e){
  e.preventDefault();
  const svc = document.getElementById('svc').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const addr = document.getElementById('addr').value;
  if(!svc || !date || !time || !name || !phone || !addr){
    alert('Please fill all fields'); return;
  }
  const details = `Service: ${svc}\nDate: ${date}\nTime: ${time}\nName: ${name}\nPhone: ${phone}\nAddress: ${addr}`;
  const mailto = `mailto:bookyouspaday@gmail.com?subject=Booking Request (${svc})&body=${encodeURIComponent(details)}`;
  window.location.href = mailto;
  document.getElementById('bookNote').textContent = 'We opened your email to confirm the booking. If nothing opened, email us at bookyouspaday@gmail.com.';
  setTimeout(()=>document.getElementById('bookNote').textContent='', 6000);
}
