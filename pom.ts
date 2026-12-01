/**
 * ==============================================================
 * Sesiunea 8: Structuri Avansate în TS & OOP (Page Object Model)
 * Proiect: QA-Commerce (E-Commerce POM Architecture)
 * ==============================================================
 * Cerințe Tehnice (Acceptance Criteria):
 * 1. Interfața Produs (id: number, nume: string, pret: number, inStoc: boolean)
 * 2. Tipul utilitar ProdusTest care elimină 'id' folosind Omit
 * 3. Clasa abstractă BasePage cu:
 *    - constructor(protected page: any)
 *    - metoda comună public navigeazaLa(url: string): void
 *    - metoda abstractă obligatorie valideazaIncarcarea(): void
 * 4. Clasa HomePage extends BasePage:
 *    - selector privat pentru bara de căutare (#search-bar)
 *    - implementarea metodei valideazaIncarcarea()
 * 5. Clasa ProductPage extends BasePage:
 *    - selector privat pentru butonul Adaugă în coș (.add-to-cart-btn)
 *    - implementarea metodei valideazaIncarcarea()
 *    - metoda publică adaugaInCos(produs: ProdusTest) care loghează produs.nume
 * Bonus (opțional): metoda generică extrageDateDinPagina<T>(selector: string, dateSimulate: T): T în BasePage
 */

// --- 1. MATRIȚELE DE DATE (Interface & Omit) ---

interface Produs {
  id: number;
  nume: string;
  pret: number;
  inStoc: boolean;
}

// Folosim Omit pentru a genera un payload curat pentru testele de UI
type ProdusTest = Omit<Produs, 'id'>;

// --- 2. CLASA DE BAZĂ (Abstractizare & Moștenire) ---

abstract class BasePage {
  // Folosim 'any' pentru page doar în acest mediu de testare.
  // În Playwright, va fi: constructor(protected page: Page) {}
  constructor(protected page: any) {}

  public navigeazaLa(url: string): void {
    console.log(`[Acțiune Comună] Se navighează către: ${url}`);
  }

  // Metodă Generică (Provocarea Bonus)
  public extrageDateDinPagina<T>(selector: string, dateSimulate: T): T {
    console.log(`[Extragere Generic] Caut selectorul ${selector} și returnez structura T...`);
    return dateSimulate;
  }

  // Contract strict pentru toți copiii
  abstract valideazaIncarcarea(): void;
}

// --- 3. CLASELE DE PAGINĂ (Încapsulare & Polimorfism) ---

class HomePage extends BasePage {
  // Selector securizat (privat)
  private selSearchBar = '#search-bar';

  constructor(page: any) {
    super(page); // Inițializăm Părintele
  }

  // Implementarea obligatorie
  public valideazaIncarcarea(): void {
    console.log('[HomePage] Validare: Bara de căutare este vizibilă pe ecran.');
  }

  public cautaProdus(numeProdus: string): void {
    console.log(`[HomePage] Scriu "${numeProdus}" în selectorul ${this.selSearchBar}`);
  }
}

class ProductPage extends BasePage {
  // Selector securizat (privat)
  private selAddToCartBtn = '.add-to-cart-btn';

  constructor(page: any) {
    super(page);
  }

  // Implementarea obligatorie cu logică specifică
  public valideazaIncarcarea(): void {
    console.log("[ProductPage] Validare: Butonul 'Adaugă în coș' este prezent și activ.");
  }

  // Folosim interfața ca un contract strict pentru Datele de Test!
  public adaugaInCos(produs: ProdusTest): void {
    console.log(`[ProductPage] Se adaugă produsul [${produs.nume}] cu prețul de ${produs.pret} lei.`);
    console.log(`[ProductPage] Dau click pe ${this.selAddToCartBtn}`);
  }
}

// --- 4. SIMULARE TEST E2E (Așa va arăta codul în Sesiunea 10) ---

console.log('=== Începe Testul E2E: Adăugare Produs ===');

const testLaptop: ProdusTest = {
  nume: 'Laptop QA Pro',
  pret: 4500,
  inStoc: true
};

const mockPlaywrightPage = {}; // Simulare obiect din framework

const acasa = new HomePage(mockPlaywrightPage);
acasa.navigeazaLa('https://qa-commerce.ro');
acasa.valideazaIncarcarea();
acasa.cautaProdus(testLaptop.nume);

const paginaProdus = new ProductPage(mockPlaywrightPage);
paginaProdus.valideazaIncarcarea();
paginaProdus.adaugaInCos(testLaptop);

const produsExtrasDinDOM = paginaProdus.extrageDateDinPagina<Produs>('.product-data', {
  id: 99,
  nume: 'Laptop QA Pro',
  pret: 4500,
  inStoc: true
});

console.log('=== Test Finalizat cu Succes ===');