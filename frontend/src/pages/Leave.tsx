import { FormEvent, useMemo, useState } from 'react';
import leaveData from '../data/leave.json';
import styles from './Page.module.css';

type Request = {
  type: string;
  status: string;
  from: string;
  to: string;
};

export default function Leave() {
  const [requests, setRequests] = useState<Request[]>(leaveData.requests);
  const [type, setType] = useState('Vacation');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [message, setMessage] = useState('');

  const canSubmit = Boolean(type && from && to);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!canSubmit) return;
    setRequests((prev) => [
      ...prev,
      { type, status: 'Pending', from, to },
    ]);
    setMessage('Leave request submitted for review.');
    setType('Vacation');
    setFrom('');
    setTo('');
  }

  const statusClass = useMemo(
    () => ({
      Approved: styles.approved,
      Pending: styles.pending,
      Denied: styles.denied,
    }),
    []
  );

  return (
    <div className={styles.pageGrid}>
      <section className={styles.panel}>
        <h2>Leave Requests</h2>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Type</th>
                <th>Status</th>
                <th>From</th>
                <th>To</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request, index) => (
                <tr key={index}>
                  <td>{request.type}</td>
                  <td>
                    <span className={`${styles.statusBadge} ${statusClass[request.status]}`}>
                      {request.status}
                    </span>
                  </td>
                  <td>{request.from}</td>
                  <td>{request.to}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.panel}>
        <h2>Request Leave</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label>
            Leave Type
            <select value={type} onChange={(event) => setType(event.target.value)}>
              <option>Vacation</option>
              <option>Sick</option>
              <option>Personal</option>
            </select>
          </label>
          <label>
            From
            <input type="date" value={from} onChange={(event) => setFrom(event.target.value)} />
          </label>
          <label>
            To
            <input type="date" value={to} onChange={(event) => setTo(event.target.value)} />
          </label>
          <button type="submit" disabled={!canSubmit}>
            Submit Request
          </button>
          {message && <div className={styles.helpText}>{message}</div>}
        </form>
      </section>
    </div>
  );
}
