const abilities = [
  { name: 'STRENGTH', value: 10, modifier: '0' },
  { name: 'DEXTERITY', value: 12, modifier: '1' },
  { name: 'CONSTITUTION', value: 14, modifier: '4' },
  { name: 'INTELLIGENCE', value: 9, modifier: '-1' },
  { name: 'WISDOM', value: 16, modifier: '3' },
  { name: 'CHARISMA', value: 14, modifier: '2' },
] as const

const savingThrows = [
  { name: 'Strength', value: '0', proficient: false },
  { name: 'Dexterity', value: '1', proficient: false },
  { name: 'Constitution', value: '4', proficient: false },
  { name: 'Intelligence', value: '-1', proficient: false },
  { name: 'Wisdom', value: '6', proficient: true },
  { name: 'Charisma', value: '5', proficient: true },
] as const

const skills = [
  ['Acrobatics (Dex)', '1', false],
  ['Animal Handling (Wis)', '3', false],
  ['Arcana (Int)', '-1', false],
  ['Athletics (Str)', '0', false],
  ['Deception (Cha)', '2', false],
  ['History (Int)', '-1', false],
  ['Insight (Wis)', '6', true],
  ['Intimidation (Cha)', '2', false],
  ['Investigation (Int)', '-1', false],
  ['Medicine (Wis)', '3', false],
  ['Nature (Int)', '-1', false],
  ['Perception (Wis)', '6', true],
  ['Performance (Cha)', '2', false],
  ['Persuasion (Cha)', '5', true],
  ['Religion (Int)', '2', true],
  ['Sleight of Hand (Dex)', '1', false],
  ['Stealth (Dex)', '1', false],
  ['Survival (Wis)', '3', false],
] as const

const attacks = [
  ['Word of Radiance', 'DC14', '2d6 Radiant'],
  ['Cure Wounds', '-', '1d8+3 Healing'],
  ['Yklwa', '+3', '1d8 Piercing'],
  ['Healing Word', '-', '1d4+3 Healing'],
  ['Guiding Bolt', '+6', '4d6 Radiant'],
  ['Prayer of Healing', '-', '2d8+3 Healing'],
  ['Spiritual Weapon', '+6', '1d8+3 Force'],
  ['Sacred Flame', 'DC14', '2d8 Radiant'],
] as const

function CharacterSheet() {
  return (
    <div className="roll20-page">
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #f0f0f0;
          color: #111;
          font-family: Arial, Helvetica, sans-serif;
        }

        button,
        input {
          font: inherit;
        }

        .roll20-page {
          min-width: 940px;
          min-height: 100vh;
          background:
            linear-gradient(rgba(255,255,255,.65), rgba(255,255,255,.65)),
            repeating-linear-gradient(0deg, #f2f2f2 0, #f2f2f2 7px, #ececec 8px);
        }

        .topbar {
          height: 62px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 28px;
          background: #fff;
          border-bottom: 1px solid #ddd;
          box-shadow: 0 1px 3px rgba(0,0,0,.12);
        }

        .roll20-logo {
          font-size: 28px;
          font-weight: 800;
          letter-spacing: -1.5px;
          color: #222;
        }

        .roll20-logo span {
          color: #e02d4f;
        }

        .top-actions {
          display: flex;
          align-items: center;
          gap: 22px;
          color: #555;
          font-size: 14px;
        }

        .top-actions i {
          display: inline-block;
          width: 18px;
          height: 18px;
          border: 2px solid #777;
          border-radius: 50%;
          vertical-align: middle;
        }

        .character-toolbar {
          height: 76px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          background: #f8f8f8;
          border-bottom: 1px solid #ddd;
        }

        .toolbar-button {
          display: flex;
          align-items: center;
          gap: 8px;
          height: 34px;
          padding: 0 12px;
          border: 1px solid #ccc;
          background: #fff;
          border-radius: 3px;
          font-size: 13px;
        }

        .toolbar-avatar {
          width: 54px;
          height: 54px;
          border: 3px solid #fff;
          border-radius: 50%;
          background:
            radial-gradient(circle at 50% 35%, #d0a36f 0 17%, transparent 18%),
            radial-gradient(circle at 50% 48%, #7a4b32 0 30%, transparent 31%),
            #c7d0cc;
          box-shadow: 0 0 0 1px #aaa;
        }

        .sheet {
          width: 820px;
          margin: 22px 0 40px 12px;
          background: #fff;
          border: 1px solid #a8a8a8;
          box-shadow: 0 2px 8px rgba(0,0,0,.15);
        }

        .sheet-header {
          position: relative;
          min-height: 126px;
          display: grid;
          grid-template-columns: 300px 1fr;
          border-bottom: 1px solid #777;
          background:
            linear-gradient(90deg, rgba(250,250,250,.98), rgba(250,250,250,.9)),
            radial-gradient(circle at 40% 40%, #ddd 0 1px, transparent 2px);
        }

        .sheet-name {
          display: flex;
          align-items: flex-end;
          padding: 0 18px 18px;
          border-right: 1px solid #888;
          background:
            linear-gradient(135deg, transparent 70%, #ddd 71%),
            #f7f7f7;
        }

        .sheet-name input {
          width: 100%;
          border: 0;
          border-bottom: 1px solid #222;
          background: transparent;
          font-size: 24px;
          padding: 4px 2px;
        }

        .sheet-name label,
        .field label {
          display: block;
          margin-top: 3px;
          color: #333;
          font-size: 9px;
          letter-spacing: .5px;
          text-align: center;
          text-transform: uppercase;
        }

        .sheet-details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          padding: 12px 18px 10px;
          gap: 10px 18px;
        }

        .field {
          border-bottom: 1px solid #333;
        }

        .field input {
          width: 100%;
          border: 0;
          background: transparent;
          padding: 2px 4px;
          font-size: 14px;
        }

        .field label {
          text-align: left;
        }

        .sheet-tabs {
          height: 34px;
          display: flex;
          align-items: stretch;
          gap: 2px;
          padding: 4px 10px 0;
          background: #ededed;
          border-bottom: 1px solid #777;
        }

        .sheet-tab {
          min-width: 72px;
          padding: 0 12px;
          border: 1px solid #888;
          border-bottom: 0;
          background: #ddd;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .sheet-tab.active {
          background: #fff;
          position: relative;
          top: 1px;
        }

        .sheet-content {
          display: grid;
          grid-template-columns: 160px 250px 1fr;
          gap: 10px;
          padding: 10px;
          background: #fff;
        }

        .left-column,
        .middle-column,
        .right-column {
          min-width: 0;
        }

        .ability {
          position: relative;
          height: 66px;
          margin-bottom: 7px;
          border: 2px solid #333;
          border-radius: 14px 14px 8px 8px;
          background: #fff;
          text-align: center;
        }

        .ability-name {
          display: block;
          padding-top: 4px;
          font-size: 9px;
          font-weight: 700;
        }

        .ability-score {
          display: block;
          font-size: 25px;
          line-height: 27px;
        }

        .ability-mod {
          position: absolute;
          left: 50%;
          bottom: -10px;
          width: 36px;
          transform: translateX(-50%);
          border: 1px solid #333;
          border-radius: 50%;
          background: #fff;
          font-size: 15px;
          line-height: 23px;
        }

        .panel {
          margin-bottom: 10px;
          border: 2px solid #333;
          border-radius: 10px;
          background: #fff;
          padding: 8px;
        }

        .panel-title {
          display: block;
          margin-top: 4px;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .4px;
          text-align: center;
          text-transform: uppercase;
        }

        .inspiration,
        .proficiency {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 36px;
          margin-bottom: 7px;
          border: 2px solid #333;
          border-radius: 9px;
          padding: 0 9px;
          font-size: 10px;
          font-weight: 700;
        }

        .inspiration input {
          width: 18px;
          height: 18px;
        }

        .proficiency strong {
          font-size: 20px;
        }

        .save-row,
        .skill-row {
          display: grid;
          grid-template-columns: 16px 26px 1fr;
          align-items: center;
          min-height: 18px;
          font-size: 10px;
        }

        .save-row input,
        .skill-row input {
          width: 12px;
          height: 12px;
          margin: 0;
        }

        .save-row strong,
        .skill-row strong {
          text-align: center;
        }

        .sheet-stat-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 6px;
          margin-bottom: 8px;
        }

        .stat-box {
          min-height: 68px;
          border: 2px solid #333;
          border-radius: 10px;
          text-align: center;
          padding: 6px 3px 3px;
        }

        .stat-box strong {
          display: block;
          font-size: 20px;
          line-height: 25px;
        }

        .stat-box span {
          display: block;
          font-size: 8px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .hp-box {
          height: 93px;
          border: 2px solid #333;
          border-radius: 10px;
          margin-bottom: 8px;
          text-align: center;
          padding: 7px;
        }

        .hp-box strong {
          display: block;
          font-size: 28px;
          line-height: 42px;
        }

        .hp-box span {
          display: block;
          font-size: 8px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .hp-box small {
          display: block;
          font-size: 9px;
          color: #555;
        }

        .hit-dice {
          display: grid;
          grid-template-columns: 1fr 54px 54px;
          gap: 3px;
          align-items: center;
          min-height: 54px;
          margin-bottom: 8px;
          border: 2px solid #333;
          border-radius: 10px;
          padding: 5px;
          font-size: 9px;
          text-align: center;
        }

        .hit-dice strong {
          display: block;
          font-size: 16px;
        }

        .death-saves {
          border: 2px solid #333;
          border-radius: 10px;
          padding: 7px;
          margin-bottom: 8px;
          font-size: 9px;
          text-align: center;
        }

        .death-saves div {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 4px 0;
        }

        .death-saves input {
          width: 15px;
          height: 15px;
        }

        .attack-table {
          border: 2px solid #333;
          border-radius: 10px;
          overflow: hidden;
          margin-bottom: 8px;
        }

        .attack-head,
        .attack-row {
          display: grid;
          grid-template-columns: 22px 1fr 58px 93px;
          align-items: center;
          min-height: 28px;
          border-bottom: 1px solid #bbb;
          font-size: 9px;
        }

        .attack-head {
          background: #eee;
          font-size: 8px;
          font-weight: 700;
          text-align: center;
          text-transform: uppercase;
        }

        .attack-row:last-child {
          border-bottom: 0;
        }

        .attack-row input {
          width: 13px;
          height: 13px;
          margin: auto;
        }

        .attack-row span {
          padding: 3px 5px;
          border-left: 1px solid #ddd;
        }

        .traits {
          border: 2px solid #333;
          border-radius: 10px;
          padding: 9px;
          margin-bottom: 8px;
          background: #fff;
          font-size: 11px;
          line-height: 1.25;
        }

        .traits h3 {
          margin: 0 0 5px;
          font-size: 9px;
          text-align: center;
          text-transform: uppercase;
        }

        .traits p {
          margin: 0 0 10px;
        }

        .rest-buttons {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }

        .rest-buttons button {
          height: 28px;
          border: 2px solid #333;
          background: #fff;
          font-size: 10px;
        }

        @media (max-width: 900px) {
          .sheet {
            margin-left: 8px;
          }
        }
      `}</style>

      <header className="topbar">
        <div className="roll20-logo">
          Roll<span>20</span>Characters
        </div>
        <div className="top-actions">
          <span><i /> Chris B.</span>
          <span>Bio &amp; Info</span>
          <span>Roll Log</span>
          <span>Compendium</span>
        </div>
      </header>

      <div className="character-toolbar">
        <button className="toolbar-button" type="button">Bio &amp; Info</button>
        <div className="toolbar-avatar" aria-label="Character avatar" />
        <button className="toolbar-button" type="button">Roll Log</button>
        <button className="toolbar-button" type="button">Compendium</button>
      </div>

      <main className="sheet">
        <section className="sheet-header">
          <div className="sheet-name">
            <div>
              <input aria-label="Character name" value="Callie" readOnly />
              <label>Character Name</label>
            </div>
          </div>
          <div className="sheet-details">
            <div className="field">
              <input value="Trickery Domain Cleric 7" readOnly />
              <label>Class &amp; Level</label>
            </div>
            <div className="field">
              <input value="Acolyte" readOnly />
              <label>Background</label>
            </div>
            <div className="field">
              <input value="Human" readOnly />
              <label>Race</label>
            </div>
            <div className="field">
              <input value="Chaotic Good" readOnly />
              <label>Alignment</label>
            </div>
            <div className="field">
              <input value="33477" readOnly />
              <label>Experience Points</label>
            </div>
          </div>
        </section>

        <nav className="sheet-tabs" aria-label="Character sheet sections">
          <button className="sheet-tab active" type="button">Core</button>
          <button className="sheet-tab" type="button">Bio</button>
          <button className="sheet-tab" type="button">Spells</button>
        </nav>

        <div className="sheet-content">
          <aside className="left-column">
            {abilities.map((ability) => (
              <div className="ability" key={ability.name}>
                <span className="ability-name">{ability.name}</span>
                <span className="ability-score">{ability.value}</span>
                <span className="ability-mod">{ability.modifier}</span>
              </div>
            ))}

            <div className="inspiration">
              <span>INSPIRATION</span>
              <input type="checkbox" aria-label="Inspiration" />
            </div>
            <div className="proficiency">
              <span>PROFICIENCY BONUS</span>
              <strong>3</strong>
            </div>

            <section className="panel">
              {savingThrows.map((save) => (
                <div className="save-row" key={save.name}>
                  <input type="checkbox" checked={save.proficient} readOnly />
                  <strong>{save.value}</strong>
                  <span>{save.name}</span>
                </div>
              ))}
              <span className="panel-title">Saving Throws</span>
            </section>

            <section className="panel">
              {skills.map(([name, value, proficient]) => (
                <div className="skill-row" key={name}>
                  <input type="checkbox" checked={proficient} readOnly />
                  <strong>{value}</strong>
                  <span>{name}</span>
                </div>
              ))}
              <span className="panel-title">Skills</span>
            </section>
          </aside>

          <section className="middle-column">
            <div className="sheet-stat-row">
              <div className="stat-box"><strong>16</strong><span>Armor Class</span></div>
              <div className="stat-box"><strong>1.12</strong><span>Initiative</span></div>
              <div className="stat-box"><strong>30</strong><span>Speed</span></div>
            </div>

            <div className="hp-box">
              <small>Hit Point Maximum: 62</small>
              <strong>62</strong>
              <span>Current Hit Points</span>
            </div>
            <div className="hp-box">
              <strong>0</strong>
              <span>Temporary Hit Points</span>
            </div>

            <div className="hit-dice">
              <div><strong>D8</strong><span>Hit Dice</span></div>
              <div><strong>7</strong><span>Available</span></div>
              <div><strong>7</strong><span>Max</span></div>
            </div>

            <section className="death-saves">
              <div><span>SUCCESSES</span><input type="checkbox" /><input type="checkbox" /><input type="checkbox" /></div>
              <div><span>FAILURES</span><input type="checkbox" /><input type="checkbox" /><input type="checkbox" /></div>
              <strong>DEATH SAVES</strong>
            </section>

            <section className="attack-table">
              <div className="attack-head">
                <span />
                <span>Name</span>
                <span>Atk</span>
                <span>Damage / Type</span>
              </div>
              {attacks.map(([name, attack, damage]) => (
                <div className="attack-row" key={name}>
                  <input type="checkbox" aria-label={`Use ${name}`} />
                  <span>{name}</span>
                  <span>{attack}</span>
                  <span>{damage}</span>
                </div>
              ))}
            </section>

            <div className="rest-buttons">
              <button type="button">Short Rest</button>
              <button type="button">Long Rest</button>
            </div>
          </section>

          <section className="right-column">
            <article className="traits">
              <h3>Personality Traits</h3>
              <p>
                Nothing can shake my optimistic attitude. Happy and bubbly, always
                looking for the positive. Very in touch with the fact that she is
                not the brightest candle that glows in the night.
              </p>
              <h3>Ideals</h3>
              <p>
                She is very indulgent. Although she knows she doesn't need everything
                and doesn't have things, she will buy what she wants.
              </p>
              <h3>Bonds</h3>
              <p>
                She is very bonded to a group of gnolls of Tymora. She has a
                particular taken to them and her bonds are strong.
              </p>
              <h3>Flaws</h3>
              <p>
                She is vain. She is insulting about it, but knows she is beautiful
                and can rub people the wrong way due to it.
              </p>
            </article>
          </section>
        </div>
      </main>
    </div>
  )
}

export default CharacterSheet
