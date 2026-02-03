import { getAllCompanies, createCompany } from './services/companyService.js';
import { createEmployee, getEmployeesByCompany } from './services/employeeService.js';

async function main() {
  console.log('--- Create Company ---');
  const company = await createCompany({
    name: 'Franco Corp',
    siret: '12345678901234',
    email: 'contact@franco.com',
    phone: '+33123456789',
    currency: 'EUR',
    internalCode: 'FRCO123',
  });
  console.log(company);

  console.log('--- Add Employees ---');
  await createEmployee({
    firstName: 'Alice',
    lastName: 'Dupont',
    email: 'alice@franco.com',
    status: 'ACTIVE',
    companyId: company.id,
  });

  await createEmployee({
    firstName: 'Bob',
    lastName: 'Martin',
    email: 'bob@franco.com',
    status: 'ACTIVE',
    companyId: company.id,
  });

  console.log('--- List Companies ---');
  const companies = await getAllCompanies();
  console.log(companies);

  console.log('--- Employees of first company ---');
  const employees = await getEmployeesByCompany(companies[0].id);
  console.log(employees);
}

main()
  .catch(console.error)
  .finally(() => console.log('Done'));
