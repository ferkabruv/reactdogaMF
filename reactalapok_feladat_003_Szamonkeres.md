# React alkalmazások fejlesztése Frontend óra | 3. alkalom

## Feladat: Eladó Házak

---

### 1. feladat

Hozz létre egy új **Vite-es React alkalmazást** `Hazak` névvel.

Az `App.tsx` fájlban hozd létre az alábbi komponenseket:

#### Fejlec komponens

**Tartalma:**

```jsx
<h1>Eladó Házak</h1>
```

#### Lábléc komponens

**Tartalma:**

Készíts egy komponenst, amiben a neved (félkövéren) és a készítés dátuma szerepel (félkövéren)!  
A dátumot egy javascript-es függvény szolgáltassa!

```jsx
<p><small>Az oldalt készítette: <b>Saját neved</b>, készítés dátuma: <i>2025.09.23.</i></small><</p>
```

---

### 2. feladat

#### HouseCard komponens

Készíts egy `HouseCard.tsx` komponenst, amely props-on keresztül fogadja az alábbi adatokat **egyenként**:

- `title`: szöveges adat *(a ház címe vagy elnevezése)*
- `location`: szöveges adat *(település, városrész stb.)*
- `isNew`: logikai adat *(új építésű-e)*
- `price`: szám típusú adat *(ár forintban)*
- `features`: szöveges tömb *(pl. erkély, garázs, medence stb.)*

A komponens írja ki:

- a ház címét
- a helyszínt
- az árat
- a jellemzőket (vesszővel elválasztva)

A `props` típusát egy `HouseCardProps` nevű `interface` segítségével add meg!

---

### 3. feladat

#### Komponens meghívása konkrét értékekkel

Az `App.tsx` fájlban hívd meg többször a `HouseCard` komponenst, és adj át neki konkrét értékeket props-ként:

| Cím                         | Helyszín        | Új?  | Ár (Ft)      | Jellemzők                        |
|-----------------------------|------------------|------|--------------|----------------------------------|
| Családi ház a Rózsadombon   | Budapest II. ker | Igen | 250000000    | panoráma, garázs, kert           |
| Tégla lakás Belvárosban     | Szeged belváros  | Nem  | 49500000     | erkély, lift, tégla              |
| Nyaraló a Balatonnál        | Balatonfüred     | Nem  | 72000000     | medence, terasz, panoráma        |
| Új építésű ikerház          | Debrecen         | Igen | 98000000     | dupla garázs, kert, napelem      |
| Felújított polgári lakás    | Pécs belváros    | Nem  | 62000000     | galéria, erkély, nagy belmagasság |
| Kertes ház a hegyekben      | Visegrád          | Nem  | 87000000     | kandalló, panoráma, pince        |
| Modern okosotthon           | Győr-Ménfőcsanak | Igen | 125000000    | okosvezérlés, garázs, kert       |

---

### 4. feladat

#### Inline stílus

A `HouseCard` komponensben alkalmazz **inline stílust**:

- Ha `isNew === true`, akkor:
  - háttér: `#DFF0D8` *(halvánzöld)*
  - szöveg: `#000`
- Ha nem új építésű, akkor:
  - háttér: `#F2F2F2`
  - szöveg: `#333`

A logikához használj **ternary (?:)** operátort!

---

### 5. feladat

#### Feltételes szövegmegjelenítés

A komponens jelenítsen meg egy külön sorban:

- Ha új építésű: `Ez egy új építésű ingatlan.`
- Ha nem: `Ez egy használt ingatlan.`

Ehhez is használj **ternary operátort**!

---

### 6. feladat

#### Külső CSS fájl használata

- Hozz létre egy `hazstilus.css` nevű fájlt, és **importáld a `HouseCard` komponensbe**.
- Készíts benne:

  - Egy `.kiemelt` class-t, amely:
    - nagyobb betűméretet
    - félkövér betűtípust alkalmaz

  - Egy `#hazkartya` id-t, amely:
    - kerettel rendelkezik
    - paddinget kap
    - kis árnyékkal van ellátva

Használd ezeket a stílusokat a `HouseCard` komponensben!

---

### 7. feladat

#### Szerkezet javítása, komponensek kombinálása

Az `App.tsx` komponensbe:

- importáld és használd fel:
  - a `Fejlec` komponenst
  - a `HouseCard` komponens(eke)t
  - a `Lábléc` komponenst

Az elemek legyenek egy `<main>` tagbe rendezve, és legyen közöttük minimális margó.

---
