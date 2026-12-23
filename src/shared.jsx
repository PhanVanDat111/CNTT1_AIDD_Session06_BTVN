export function formatDate(date) {
  return date.split('-').reverse().join('/');
}

export function DateField({value, onChange}) {
  return <label className="date">
    Ngày: {formatDate(value)}
    <input type="date" aria-label="Ngày" value={value}
      onChange={event => { if (event.target.value) onChange(event); }} />
  </label>;
}

export async function api(path, options) {
  let response, data;
  try {
    response = await fetch(path, options);
    data = await response.json();
  } catch {
    throw new Error('Không thể kết nối máy chủ. Vui lòng thử lại.');
  }
  if (!response.ok) throw new Error(data.error || 'Có lỗi xảy ra. Vui lòng thử lại.');
  return data;
}
