// What the application itself says at a path in each language.
export const speaks = { path: '/admin/library/book/', en: 'Select book to change', ja: '変更する 本 を選択', zh: '选择 图书 来修改' };

export default async ({ app, step, assert }) => {
  await step('demo logs in', async () => {
    await app.getByLabel('Username').fill('demo');
    await app.getByLabel('Password').fill('demo');
    await app.getByRole('button', { name: 'Log in' }).click();
    await app.getByRole('link', { name: 'Books', exact: true }).first().waitFor();
  });
  await step('the list has the seeds', async () => {
    await app.getByRole('link', { name: 'Books', exact: true }).first().click();
    await app.getByRole('link', { name: 'Alice in Wonderland' }).waitFor();
  });
  await step('the form opens', async () => {
    await app.locator('.object-tools .addlink').click();
    await app.locator('#id_title').waitFor();
  });
  await step('a book is added', async () => {
    await app.locator('#id_title').fill('Through the Looking-Glass');
    await app.locator('#id_author').selectOption({ label: 'Lewis Carroll' });
    await app.locator('#id_published').fill('1871');
    await app.locator('input[name=_save]').click();
    await app.locator('.messagelist .success').waitFor();
  });
  await step('it is found', async () => {
    await app.locator('#searchbar').fill('Looking');
    await app.locator('#changelist-search input[type=submit]').click();
    await app.getByText('1 result').waitFor();
    assert.equal(await app.locator('#result_list tbody tr').count(), 1);
  });
};
