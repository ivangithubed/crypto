const SortSelector = ({ sortBy, onSortChange }) => {
  return (
    <div className='controls'>
      <label htmlFor='sort'>Сортувати за:</label>
      <select
        id='sort'
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value='market_cap_desc'>Ринкова капіталізація (від вищої до нижчої)</option>
        <option value='price_desc'>Ціна (від вищої до нижчої)</option>
        <option value='price_asc'>Ціна (від нижчої до вищої)</option>
        <option value='change_desc'>Зміна за 24г (від вищої до нижчої)</option>
        <option value='change_asc'>Зміна за 24г (від нижчої до вищої)</option>
      </select>
    </div>
  );
};

export default SortSelector;