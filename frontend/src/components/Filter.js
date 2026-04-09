import React from 'react';

const Filter = ({ filter, onFilterChange }) => {
    return (
        <form className="filter-form" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="filter-input">Filtro de Nombre</label>
            <input
                id="filter-input"
                type="text"
                placeholder="Nombre"
                value={filter}
                onChange={(e) => onFilterChange(e.target.value)}
            />
            <button type="submit">Buscar</button>
        </form>
    );
};

export default Filter;
