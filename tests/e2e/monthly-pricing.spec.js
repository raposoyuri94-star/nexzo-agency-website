import { test, expect } from '@playwright/test';

test('monthly plans show inclusions and carry the selected monthly price to contact', async ({
  page,
}) => {
  for (const [id, name, price] of [
    ['manutencao-sem-dominio', 'Manutenção sem domínio', '4 000'],
    ['manutencao-completa', 'Manutenção completa', '5 000'],
    ['sistema-gestao', 'Sistema de gestão', '6 500'],
  ]) {
    await page.goto('./precos');
    const card = page
      .locator('.monthly-plan')
      .filter({ has: page.getByRole('heading', { name, exact: true }) });
    await expect(card.locator('.plan-price')).toContainText(/por mês/);
    await expect(card).toContainText('Alojamento (hosting) incluído');
    await card.getByRole('link', { name: 'Pedir este plano' }).click();
    await expect(page).toHaveURL(new RegExp(`mensal=${id}`));
    await expect(page.getByLabel('Investimento previsto')).toHaveValue(
      new RegExp(`^${price.replace(' ', '\\s')} MT por mês$`),
    );
    await expect(page.getByLabel('Conte-nos um pouco sobre o projeto')).toHaveValue(
      new RegExp(name),
    );
  }
});
