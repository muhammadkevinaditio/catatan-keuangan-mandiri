// src/App.jsx (PR #2 — Integrasi TransactionList & Hapus Transaksi)
import { useState, useEffect } from "react";
import "./App.css";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

const formatRupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("catatan-keuangan-mandiri-tx");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: "Uang saku awal",
            amount: 500000,
            type: "Pemasukan",
            category: "Lainnya",
            createdAt: "21/12/2026",
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem(
      "catatan-keuangan-mandiri-tx",
      JSON.stringify(transactions),
    );
  }, [transactions]);

  const handleAddTransaction = (newTx) => {
    setTransactions((prev) => [newTx, ...prev]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const totalIncome = transactions
    .filter((t) => t.type === "Pemasukan")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "Pengeluaran")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Catatan Keuangan Pribadi</h1>
        <p>Proyek Mandiri Akhir — Spec-Driven Vibe Coding &amp; Git Workflow</p>
      </header>

      <section className="grid-ringkasan">
        <div className="kartu">
          <p className="label-ringkasan">Pemasukan</p>
          <p className="nilai-ringkasan">{formatRupiah(totalIncome)}</p>
        </div>
        <div className="kartu">
          <p className="label-ringkasan">Pengeluaran</p>
          <p className="nilai-ringkasan">{formatRupiah(totalExpense)}</p>
        </div>
        <div className="kartu">
          <p className="label-ringkasan">Saldo Bersih</p>
          <p className="nilai-ringkasan">{formatRupiah(balance)}</p>
        </div>
      </section>

      <section className="kartu">
        <h2>Tambah Transaksi</h2>
        <TransactionForm onAddTransaction={handleAddTransaction} />
      </section>

      <section className="kartu">
        <h2>Daftar Transaksi</h2>
        <TransactionList
          transactions={transactions}
          onDeleteTransaction={handleDeleteTransaction}
        />
      </section>
    </div>
  );
}

export default App;
