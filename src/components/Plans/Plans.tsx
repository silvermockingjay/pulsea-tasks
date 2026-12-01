import type { Plan } from '../../utils/data';
import type { ChangeEventHandler } from 'react';

interface PlansProps {
  plans: Plan[];
  selectedPlanId: number | null;
  onChange: ChangeEventHandler<HTMLInputElement>;
}

export function Plans({ plans, selectedPlanId, onChange }: PlansProps) {
  return (
    <section className="w-full flex flex-col justify-center items-center gap-4 font-sans text-black text-base">
      <h2 className="text-lg font-medium">Выберите тариф</h2>
      <div className="flex flex-col justify-start items-center gap-4 py-4 w-full">
        {plans.map((plan) => (
          <div key={plan.id} className="w-full max-w-[480px] px-4">
            <input
              type="radio"
              id={plan.title}
              name="plans"
              value={plan.id}
              className="peer sr-only"
              checked={plan.id === selectedPlanId}
              onChange={onChange}
            />
            <label
              htmlFor={plan.title}
              className="flex w-full cursor-pointer items-start justify-between gap-4 rounded-xl bg-zinc-200 p-4 transition-colors hover:bg-emerald-50 peer-checked:bg-emerald-100 hover:ring-1 hover:ring-emerald-800"
            >
              <div className="flex flex-col gap-1 w-full">
                <span className="font-medium">{plan.title}</span>
                <span className="text-sm text-zinc-500">Действителен: {plan.days} дней</span>
                <span className="text-sm text-zinc-500">
                  Количество посещений: {plan.visits === null ? 'Безлимит' : plan.visits}
                </span>
              </div>
              <span className="whitespace-nowrap font-bold">{plan.price} руб</span>
            </label>
          </div>
        ))}
      </div>
    </section>
  );
}
