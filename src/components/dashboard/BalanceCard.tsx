import { formatCurrency } from "../../utils/format";

type BalanceCardProps = {
  income: number;
  expense: number;
  balance: number;
  monthExpense: number;
};

export function BalanceCard({
  income,
  expense,
  balance,
  monthExpense
}: BalanceCardProps) {
  return (
    <section className="balance-card">
      <div className="balance-head">
        <div>
          <span className="balance-label">Текущий баланс</span>
          <strong>{formatCurrency(balance)}</strong>
        </div>
        <div className="balance-pill">
          <span>За месяц</span>
          <strong>{formatCurrency(monthExpense)}</strong>
        </div>
      </div>

      <div className="balance-stats">
        <article>
          <span>Доходы</span>
          <strong className="money-income">{formatCurrency(income)}</strong>
        </article>
        <article>
          <span>Расходы</span>
          <strong className="money-expense">{formatCurrency(expense)}</strong>
        </article>
      </div>
    </section>
  );
}
