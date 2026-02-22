<script>
// Full artificial Kenya pharmacy drug list
const drugs = [
  { name:"Paracetamol", strength:"500mg", price:50, type:"OTC" },
  { name:"Ibuprofen", strength:"400mg", price:80, type:"OTC" },
  { name:"Aspirin", strength:"75mg", price:60, type:"OTC" },
  { name:"Vitamin C", strength:"500mg", price:40, type:"OTC" },
  { name:"Cough Syrup", strength:"100ml", price:150, type:"OTC" },
  { name:"Chlorpheniramine", strength:"4mg", price:100, type:"OTC" },
  { name:"Cetirizine", strength:"10mg", price:120, type:"OTC" },
  { name:"Loperamide", strength:"2mg", price:70, type:"OTC" },
  { name:"Metformin", strength:"500mg", price:200, type:"Prescription" },
  { name:"Glibenclamide", strength:"5mg", price:180, type:"Prescription" },
  { name:"Amoxicillin", strength:"500mg", price:120, type:"Prescription" },
  { name:"Azithromycin", strength:"250mg", price:180, type:"Prescription" },
  { name:"Ciprofloxacin", strength:"500mg", price:220, type:"Prescription" },
  { name:"Doxycycline", strength:"100mg", price:200, type:"Prescription" },
  { name:"Omeprazole", strength:"20mg", price:150, type:"Prescription" },
  { name:"Pantoprazole", strength:"40mg", price:180, type:"Prescription" },
  { name:"Salbutamol Inhaler", strength:"100mcg", price:500, type:"Prescription" },
  { name:"Fluticasone Nasal Spray", strength:"50mcg", price:450, type:"Prescription" },
  { name:"Hydrocortisone Cream", strength:"1%", price:120, type:"OTC" },
  { name:"Furosemide", strength:"40mg", price:90, type:"Prescription" },
  { name:"Amlodipine", strength:"5mg", price:150, type:"Prescription" },
  { name:"Losartan", strength:"50mg", price:180, type:"Prescription" },
  { name:"Simvastatin", strength:"20mg", price:200, type:"Prescription" },
  { name:"Cetomacrogol Cream", strength:"100g", price:100, type:"OTC" },
  { name:"Antacid Tablets", strength:"500mg", price:60, type:"OTC" },
  { name:"Multivitamin Syrup", strength:"100ml", price:150, type:"OTC" },
  { name:"Ferrous Sulphate", strength:"200mg", price:90, type:"OTC" },
  { name:"Prednisolone", strength:"5mg", price:250, type:"Prescription" },
  { name:"Salicylic Acid", strength:"2%", price:80, type:"OTC" },
  { name:"Diclofenac", strength:"50mg", price:120, type:"Prescription" },
  { name:"Naproxen", strength:"250mg", price:150, type:"Prescription" },
  { name:"Hydroxyzine", strength:"25mg", price:180, type:"Prescription" },
  { name:"Metronidazole", strength:"400mg", price:130, type:"Prescription" },
  { name:"Clotrimazole Cream", strength:"1%", price:110, type:"OTC" },
  { name:"Ketoconazole Shampoo", strength:"100ml", price:220, type:"OTC" },
  { name:"Loratadine", strength:"10mg", price:120, type:"OTC" },
  { name:"Paracetamol Syrup", strength:"120mg/5ml", price:100, type:"OTC" },
  { name:"Cefuroxime", strength:"250mg", price:250, type:"Prescription" },
  { name:"Prednisone", strength:"10mg", price:300, type:"Prescription" },
  { name:"Clopidogrel", strength:"75mg", price:250, type:"Prescription" },
  { name:"Warfarin", strength:"5mg", price:280, type:"Prescription" },
  { name:"Lisinopril", strength:"10mg", price:200, type:"Prescription" },
  { name:"Hydralazine", strength:"50mg", price:220, type:"Prescription" },
];

// Display all drugs
function displayDrugs() {
  const tableBody = document.querySelector("#drugTable tbody");
  tableBody.innerHTML = "";
  drugs.forEach(drug => {
    const row = document.createElement("tr");
    const nameCell = document.createElement("td"); nameCell.textContent = drug.name;
    const strengthCell = document.createElement("td"); strengthCell.textContent = drug.strength;
    const priceCell = document.createElement("td"); priceCell.textContent = drug.price;
    const typeCell = document.createElement("td"); typeCell.textContent = drug.type;
    typeCell.className = drug.type.toLowerCase();
    row.appendChild(nameCell);
    row.appendChild(strengthCell);
    row.appendChild(priceCell);
    row.appendChild(typeCell);
    tableBody.appendChild(row);
  });
}

// Search function
function searchDrug() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const tableBody = document.querySelector("#drugTable tbody");
  tableBody.innerHTML = "";
  drugs.forEach(drug => {
    if(drug.name.toLowerCase().includes(query) || drug.strength.toLowerCase().includes(query)) {
      const row = document.createElement("tr");
      const nameCell = document.createElement("td"); nameCell.textContent = drug.name;
      const strengthCell = document.createElement("td"); strengthCell.textContent = drug.strength;
      const priceCell = document.createElement("td"); priceCell.textContent = drug.price;
      const typeCell = document.createElement("td"); typeCell.textContent = drug.type;
      typeCell.className = drug.type.toLowerCase();
      row.appendChild(nameCell);
      row.appendChild(strengthCell);
      row.appendChild(priceCell);
      row.appendChild(typeCell);
      tableBody.appendChild(row);
    }
  });
}

displayDrugs();
</script>

