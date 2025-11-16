import React from "react";

function formatCurrency(val){
  try{
    const n = Number(val);
    if (Number.isFinite(n)) return '₹' + n.toLocaleString();
  }catch(e){}
  return val;
}

export default function PrettyResponse({ data }){
  if (!data) return null;

  const handleCopy = async () => {
    try{
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      alert('Response copied to clipboard');
    }catch(e){
      console.warn(e);
    }
  };

  // If the backend returned a plain string or message
  if (typeof data === 'string'){
    return (
      <div className="card output-box">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <strong>Message</strong>
          <button className="secondary-btn" onClick={handleCopy}>Copy</button>
        </div>
        <div style={{marginTop:10,whiteSpace:'pre-wrap'}}>{data}</div>
      </div>
    );
  }

  // Assume object
  return (
    <div className="card output-box">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <strong>Server Response</strong>
        <div style={{display:'flex',gap:8}}>
          <button className="secondary-btn" onClick={handleCopy}>Copy JSON</button>
        </div>
      </div>

      <div style={{marginTop:12}}>
        {data.error && (
          <div style={{padding:10,background:'#fff1f2',borderRadius:8,color:'#b91c1c',marginBottom:8}}>
            {data.error}
          </div>
        )}

        {('predicted_value' in data) && (
          <div className="key-val" style={{background:'#f8fafc',borderRadius:8}}>
            <div className="label">Predicted Capital Expenditure</div>
            <div className="value">{formatCurrency(data.predicted_value)}</div>
          </div>
        )}

        {data.input_values && (
          <div style={{marginTop:12}}>
            <div style={{fontWeight:700,marginBottom:8}}>Values Retrieved from DB</div>
            <div style={{borderRadius:8,overflow:'hidden',border:'1px solid #eef2ff'}}>
              {Object.entries(data.input_values).map(([k,v])=> (
                <div key={k} className="key-val">
                  <div className="label">{k}</div>
                  <div className="value">{typeof v === 'number' ? v.toLocaleString() : String(v)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Fallback show full JSON for anything else */}
        {!data.input_values && !('predicted_value' in data) && !data.error && (
          <pre style={{marginTop:12,whiteSpace:'pre-wrap'}}>{JSON.stringify(data, null, 2)}</pre>
        )}
      </div>
    </div>
  );
}
