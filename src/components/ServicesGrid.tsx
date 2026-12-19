import { Bike, Car, Hash, Package, ShieldAlert, UtensilsCrossed } from 'lucide-react';
import type { RideDeliveryCategory } from '@/src/lib/ethiopia';
import type { UssdCategory } from './CarrierUssdModal';

export function ServicesGrid({ am, onCodes, onTransport }: {
  am: boolean;
  onCodes: (category: UssdCategory) => void;
  onTransport: (category: RideDeliveryCategory) => void;
}) {
  const groups = [
    { id:'emergency', icon:ShieldAlert, title:am ? 'የአደጋ ጊዜ' : 'Emergency', hint:am ? 'ፖሊስ፣ እሳት፣ አምቡላንስ' : 'Police, fire, ambulance', open:()=>onCodes('emergency') },
    { id:'ussd', icon:Hash, title:am ? 'የስልክ ኮዶች' : 'Mobile codes', hint:am ? 'ቀሪ ሂሳብ፣ ፓኬጅ' : 'USSD & balance', open:()=>onCodes('all') },
    { id:'ride', icon:Car, title:am ? 'ታክሲ' : 'Rides', hint:am ? 'መኪና እና ታክሲ' : 'Cars & taxis', open:()=>onTransport('ride') },
    { id:'motors', icon:Bike, title:am ? 'ሞተር' : 'Motors', hint:am ? 'ሞተር ታክሲ እና ዴሊቨሪ' : 'Taxis & couriers', open:()=>onTransport('motors') },
    { id:'food', icon:UtensilsCrossed, title:am ? 'ምግብ' : 'Food', hint:am ? 'ምግብ እና ግሮሰሪ' : 'Meals & groceries', open:()=>onTransport('food') },
    { id:'courier', icon:Package, title:am ? 'ዕቃ ማድረስ' : 'Parcels', hint:am ? 'መልእክት እና ጥቅል' : 'Parcel delivery', open:()=>onTransport('courier') },
  ];
  return <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
    {groups.map(({id, icon: Icon, title, hint, open}) => (
      <button key={id} type="button" onClick={open} className="flex flex-col text-left rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[var(--dark-surface)] p-3 sm:p-4 hover:border-orange-400 active:bg-orange-500/10">
        <Icon size={21} aria-hidden="true" className={id === 'emergency' ? 'text-red-700 dark:text-red-300' : 'text-[#A33F00] dark:text-orange-300'} />
        <span className="block mt-2 text-sm font-bold">{title}</span>
        <span className="block mt-0.5 text-xs leading-4 text-slate-600 dark:text-slate-300">{hint}</span>
      </button>
    ))}
  </div>;
}
