import styles from "./TreatmentGroup.module.css";

export default function TreatmentGroup({ area, picked, onToggle }) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{area.name}</legend>
      <ul className={styles.list}>
        {area.items.map((item) => {
          const key = `${area.name}: ${item}`;
          return (
            <li key={item}>
              <label className={styles.item}>
                <input type="checkbox" name="interesse" value={key} autoComplete="off" className={styles.input} checked={picked.includes(key)} onChange={() => onToggle(key)} />
                <span className={styles.name}>{item}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
