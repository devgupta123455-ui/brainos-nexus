export const metrics = [
 ['Total Employees','1,248','1,120 full-time · 128 contractors'],
 ['Open Positions','32','12 active searches'],
 ['Active Candidates','186','42 interviewing'],
 ['Scheduled Interviews','24','8 today · 16 upcoming'],
];
export function workforce(scope: string | null) {
 if (scope !== null && scope !== 'demo') return {ok:false as const,error:{code:'INVALID_SCOPE',message:'Only demo scope is supported.'}};
 return {ok:true as const,data:{source:'fictional',metrics}};
}
