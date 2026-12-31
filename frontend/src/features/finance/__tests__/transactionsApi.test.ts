import {beforeEach,expect,it,vi} from 'vitest';
import {apiRequest} from '../../../shared/lib/apiClient';
import {listTransactions,mutateTransaction,transactionDetail,tashkentToday} from '../api/transactionsApi';
vi.mock('../../../shared/lib/apiClient',()=>({apiRequest:vi.fn()}));
const id='11111111-1111-4111-8111-111111111111',maker='22222222-2222-4222-8222-222222222222';
export const model=()=>({id,tenantId:'a',kind:'income',accountId:id,toAccountId:null,originalId:null,amount:'100.00',currency:'UZS',accountingDate:'2026-12-31',sourceRef:'REF',category:'advance',counterparty:'Synthetic',department:'',costCenter:'',note:'',createdBy:maker,submittedBy:maker,approvedBy:null,status:'submitted',version:2,reversed:false,rejectionReason:null,postedAt:null,policyVersion:'TX-D01-08-v1'});
const envelope=(data:unknown)=>({tenantId:'a',contractVersion:'finance-transactions-v1',data});
beforeEach(()=>vi.resetAllMocks());
it('rejects foreign tenant and malformed amount',async()=>{vi.mocked(apiRequest).mockResolvedValue({tenantId:'b',contractVersion:'finance-transactions-v1',data:{items:[],next:null}});await expect(listTransactions('a',{},new AbortController().signal)).rejects.toThrow();vi.mocked(apiRequest).mockResolvedValue(envelope({items:[{...model(),amount:'NaN'}],next:null}));await expect(listTransactions('a',{},new AbortController().signal)).rejects.toThrow();});
it('accepts scoped participant names and rejects unrelated labels',async()=>{vi.mocked(apiRequest).mockResolvedValue(envelope({transaction:model(),history:[],actorNames:{[maker]:'Maker'}}));expect((await transactionDetail('a',id,new AbortController().signal)).actorNames[maker]).toBe('Maker');vi.mocked(apiRequest).mockResolvedValue(envelope({transaction:model(),history:[],actorNames:{[id]:'Foreign directory'}}));await expect(transactionDetail('a',id,new AbortController().signal)).rejects.toThrow();});
it('preserves mutation key and explicit scope',async()=>{vi.mocked(apiRequest).mockResolvedValue(envelope({id,version:3}));await mutateTransaction('a',{action:'approve',id,payload:{expectedVersion:2,sourceVerified:true},key:maker},new AbortController().signal);expect(apiRequest).toHaveBeenCalledWith('/finance/transactions/'+id+'/approve',expect.objectContaining({tenantId:'a',headers:{'Idempotency-Key':maker}}));});

it('uses Tashkent calendar day across the UTC boundary',()=>{vi.useFakeTimers();try{vi.setSystemTime(new Date('2026-12-31T20:00:00Z'));expect(tashkentToday()).toBe('2027-01-01');}finally{vi.useRealTimers();}});
