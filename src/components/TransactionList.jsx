// src/components/TransactionList.jsx
import { useState } from "react";

const formatRupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

function TransactionList({ transactions, onDeleteTransaction }) {
  const [filterType, setFilterType] = useState("Semua");

  const filtered = transactions.filter((tx) => {
    if (filterType === "Pemasukan") return tx.type === "Pemasukan";
    if (filterType === "Pengeluaran") return tx.type === "Pengeluaran";
    return true;
  });

  return (
    <div>
      <div className="baris">
        {["Semua", "Pemasukan", "Pengeluaran"].map((tipe) => (
          <button
            key={tipe}
            type="button"
            className={`tombol tombol-filter ${filterType === tipe ? "aktif" : ""}`}
            onClick={() => setFilterType(tipe)}
          >
            {tipe}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="kosong">Belum ada transaksi pada kategori ini.</p>
      ) : (
        <ul className="daftar-transaksi">
          {filtered.map((tx) => (
            <li key={tx.id} className="item-transaksi">
              <div>
                <strong>{tx.title}</strong>
                <div style={{ fontSize: "12px", color: "#6b7280" }}>
                  {tx.category} • {tx.createdAt}
                </div>
              </div>
              <div className="baris" style={{ alignItems: "center" }}>
                <span className={`badge-tipe badge-${tx.type}`}>{tx.type}</span>
                <strong>
                  {tx.type === "Pemasukan" ? "+" : "-"}
                  {formatRupiah(tx.amount)}
                </strong>
                <button
                  type="button"
                  className="tombol tombol-hapus"
                  onClick={() => onDeleteTransaction(tx.id)}
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TransactionList;
