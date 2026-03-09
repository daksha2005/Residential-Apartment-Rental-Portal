import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../services/api.service';
import { Payment } from '../../../models';
import { AdminSidebarComponent } from '../sidebar/admin-sidebar.component';

@Component({
  selector: 'app-admin-payments',
  standalone: true,
  imports: [CommonModule, AdminSidebarComponent],
  template: `
    <div class="admin-layout bg-gray-50/50">
      <app-admin-sidebar></app-admin-sidebar>
      <main class="overflow-auto scrollbar-hide">
        <div class="p-8 lg:p-12 max-w-[1600px] mx-auto">
          <!-- Header Matrix -->
          <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 fade-in-up">
            <div>
              <div class="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-4">Financial Oversight</div>
              <h1 class="text-4xl font-bold text-primary" style="font-family:'Playfair Display',serif">Revenue Audit Log</h1>
            </div>
          </div>

          <!-- Intelligence Grid -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div class="card p-8 border-none shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] fade-in-up stagger-1">
              <div class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-4">Total Transaction Volume</div>
              <div class="text-4xl font-bold text-primary italic" style="font-family:'Playfair Display',serif">{{ payments().length }} <span class="text-[10px] uppercase font-bold tracking-widest text-gray-400 not-italic ml-2">Units</span></div>
            </div>
            <div class="card p-8 border-none shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] fade-in-up stagger-2 bg-primary">
              <div class="text-[9px] font-bold text-white/40 uppercase tracking-widest mb-4">Verified Capital Inflow</div>
              <div class="text-4xl font-bold text-white italic" style="font-family:'Playfair Display',serif">
                \${{ totalCollected() | number:'1.0-0' }}
              </div>
            </div>
            <div class="card p-8 border-none shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] fade-in-up stagger-3">
              <div class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-4">Deposit Reserve Balance</div>
              <div class="text-4xl font-bold text-accent italic" style="font-family:'Playfair Display',serif">
                \${{ totalDeposits() | number:'1.0-0' }}
              </div>
            </div>
          </div>

          <!-- Transaction Matrix -->
          <div class="card p-0 border-none shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] overflow-hidden fade-in-up stagger-4">
            <div class="overflow-x-auto">
              <table class="w-full text-left">
                <thead>
                  <tr class="bg-gray-50/50">
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Transaction ID / Hash</th>
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Entity</th>
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Classification</th>
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Gross Amount</th>
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Transmission Date</th>
                    <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] text-right">Verification</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-50">
                  @for (p of payments(); track p.id) {
                    <tr class="hover:bg-gray-50/40 transition-colors group">
                      <td class="px-8 py-6">
                        <div class="flex items-center gap-3">
                          <span class="material-icons text-xs text-gray-200">receipt_long</span>
                          <span class="text-[9px] font-mono text-gray-400 font-bold uppercase tracking-widest">{{ p.transaction_id || 'LOCAL-TX' }}</span>
                        </div>
                      </td>
                      <td class="px-8 py-6">
                         <span class="text-xs font-bold text-primary italic" style="font-family:'Playfair Display',serif">{{ p.tenant_name }}</span>
                      </td>
                      <td class="px-8 py-6">
                        <span class="px-3 py-1.5 rounded-xl text-[8px] font-bold uppercase tracking-widest border border-gray-100" 
                              [class]="p.payment_type === 'rent' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' : 'bg-amber-50 text-amber-700 border-amber-100'">
                          {{ p.payment_type }}
                        </span>
                      </td>
                      <td class="px-8 py-6 text-sm font-bold text-primary italic" style="font-family:'Playfair Display',serif">\${{ p.amount | number }}</td>
                      <td class="px-8 py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ p.payment_date | date:'MMM d, y' }}</td>
                      <td class="px-8 py-6 text-right">
                        <span class="px-4 py-2 rounded-xl text-[9px] font-bold uppercase tracking-widest shadow-sm inline-flex items-center gap-2"
                              [class]="p.status === 'completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'">
                          <span class="w-1 h-1 rounded-full" [class]="p.status === 'completed' ? 'bg-emerald-500' : 'bg-rose-500'"></span>
                          {{ p.status }}
                        </span>
                      </td>
                    </tr>
                  }
                  @if (payments().length === 0) {
                    <tr>
                      <td colspan="6" class="px-8 py-24 text-center">
                         <div class="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                           <span class="material-icons text-gray-200">account_balance</span>
                         </div>
                         <h3 class="text-lg font-bold text-primary italic" style="font-family:'Playfair Display',serif">No Records Identified</h3>
                         <p class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">Financial ledger initialization required.</p>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  `
})
export class AdminPaymentsComponent implements OnInit {
  payments = signal<Payment[]>([]);
  totalCollected = signal(0);
  totalDeposits = signal(0);

  constructor(private adminService: AdminService) { }

  ngOnInit() {
    this.adminService.getPayments().subscribe(payments => {
      this.payments.set(payments);
      this.totalCollected.set(payments.reduce((sum, p) => sum + p.amount, 0));
      this.totalDeposits.set(payments.filter(p => p.payment_type === 'deposit').reduce((sum, p) => sum + p.amount, 0));
    });
  }
}
