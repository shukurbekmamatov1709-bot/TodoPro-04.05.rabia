import styles from "./FilterBar.module.css";

interface FilterBarProps {
  filter: "All" | "Done" | "Active";
  onChangeFilter: (filter: "All" | "Done" | "Active") => void;
}

const FilterBar = ({ filter, onChangeFilter }: FilterBarProps) => {
  return (
    <div className={styles.filterBar}>
      <button
        className={filter === "All" ? styles.active : ""}
        onClick={() => onChangeFilter("All")}
      >
        Все
      </button>
      <button
        className={filter === "Done" ? styles.active : ""}
        onClick={() => onChangeFilter("Done")}
      >
        Готово
      </button>
      <button
        className={filter === "Active" ? styles.active : ""}
        onClick={() => onChangeFilter("Active")}
      >
        В процессе
      </button>
    </div>
  );
};

export default FilterBar;
