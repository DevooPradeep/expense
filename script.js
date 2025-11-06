document.addEventListener('DOMContentLoaded', () => {
  let totalSalary = 0;
  let remainingSalary = 0;
  const remainingDisplay = document.getElementById('remaining');

  // Set total salary
  document.getElementById('set-salary').addEventListener('click', () => {
    const salaryInput = document.getElementById('total-salary');
    totalSalary = parseFloat(salaryInput.value) || 0;
    remainingSalary = totalSalary;
    remainingDisplay.textContent = remainingSalary.toFixed(2);
    salaryInput.value = '';
  });

  // Submit daily expenses
  document.getElementById('submit-expenses').addEventListener('click', () => {
    const expense1 = parseFloat(document.getElementById('expense1').value) || 0;
    const expense2 = parseFloat(document.getElementById('expense2').value) || 0;
    const expense3 = parseFloat(document.getElementById('expense3').value) || 0;
    const expense4 = parseFloat(document.getElementById('expense4').value) || 0;

    const totalExpense = expense1 + expense2 + expense3 + expense4;
    remainingSalary -= totalExpense;

    if (remainingSalary < 0) remainingSalary = 0; // Prevent negative
    remainingDisplay.textContent = remainingSalary.toFixed(2);

    // Clear inputs
    document.getElementById('expense1').value = '';
    document.getElementById('expense2').value = '';
    document.getElementById('expense3').value = '';
    document.getElementById('expense4').value = '';
  });
});