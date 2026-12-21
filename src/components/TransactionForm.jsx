// src/components/TransactionForm.jsx
import { useState } from "react";

function TransactionForm({ onAddTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Pengeluaran");
  const [category, setCategory] = useState("Makan & Minum");

  const numericAmount = Number(amount);
  const isInvalid =
    title.trim() === "" || Number.isNaN(numericAmount) || numericAmount <= 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isInvalid) return;

    onAddTransaction({
      id: Date.now(),
      title: title.trim(),
      amount: numericAmount,
      type,
      category,
      createdAt: new Date().toLocaleDateString("id-ID"),
    });

    setTitle("");
    setAmount("");
    setType("Pengeluaran");
    setCategory("Makan & Minum");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="baris">
        <input
          className="input"
          type="text"
          placeholder="Keterangan transaksi (mis. Makan siang kos)..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="input"
          type="number"
          min="1"
          placeholder="Nominal (Rp)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select
          className="select"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="Pemasukan">Pemasukan</option>
          <option value="Pengeluaran">Pengeluaran</option>
        </select>
        <select
          className="select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Makan & Minum">Makan &amp; Minum</option>
          <option value="Transportasi">Transportasi</option>
          <option value="Kuliah">Kuliah</option>
          <option value="Tabungan / Investasi">Tabungan / Investasi</option>
          <option value="Lainnya">Lainnya</option>
        </select>
        <button className="tombol" type="submit" disabled={isInvalid}>
          Simpan
        </button>
      </div>
    </form>
  );
}

export default TransactionForm;
