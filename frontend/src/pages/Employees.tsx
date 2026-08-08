import { useMemo, useState } from 'react';
import employeeData from '../data/employees.json';
import styles from './Page.module.css';

export default function Employees() {
  const [query, setQuery] = useState('');

  const filteredEmployees = useMemo(
    () => employeeData.employees.filter((employee) => {
      const lowerQuery = query.toLowerCase();
      return (
        employee.name.toLowerCase().includes(lowerQuery) ||
        employee.role.toLowerCase().includes(lowerQuery) ||
        employee.department.toLowerCase().includes(lowerQuery) ||
        employee.email.toLowerCase().includes(lowerQuery)
      );
    }),
    [query]
  );

  return (
    <div className={styles.pageGrid}>
      <section className={styles.panel}>
        <div className={styles.searchRow}>
          <h2>Employee Directory</h2>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search employees..."
          />
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Department</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.email}>
                  <td>{employee.name}</td>
                  <td>{employee.role}</td>
                  <td>{employee.department}</td>
                  <td>{employee.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
