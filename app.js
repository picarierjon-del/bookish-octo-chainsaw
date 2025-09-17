$('#btnCSV').addEventListener('click', ()=>{
  let csv='Tipo,Data,Descrizione,Netto,IVA%,IVA,Totale\n';
  ['vendite','spese'].forEach(t=>{
    state[t].forEach(r=>{
      csv+=`${t},${r.data},${r.desc},${r.netto},${r.ivaPerc},${r.iva},${r.tot}\n`;
    });
  });
  const blob=new Blob([csv],{type:'text/csv'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='contabilita.csv';
  a.click();
});