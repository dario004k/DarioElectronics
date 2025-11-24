// Update copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// Supabase setup
const supabaseUrl = 'https://ltahapybvfijpmycmjbg.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0YWhhcHlidmZpanBteWNtamJnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxODMwODYsImV4cCI6MjA3ODc1OTA4Nn0.eX98TZWXuELiNSbEW-cLZcpiR7zK56djH4mYEXD3smk';

const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

// Form submission
document.getElementById("orderForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const product = document.getElementById("product").value.trim();
  const name    = document.getElementById("name").value.trim();
  const email   = document.getElementById("email").value.trim();
  const phone   = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();

  if (!product || !name || !email || !phone || !address) {
    alert("Please fill in all fields");
    return;
  }

  try {
    const { error } = await supabase
      .from('orders')
      .insert({ product, name, email, phone, address });

    if (error) throw error;

    alert("Order placed successfully! Thank you!");
    document.getElementById("orderForm").reset();

  } catch (err) {
    console.error("Supabase error:", err);
    alert("Something went wrong: " + err.message);
  }
});