export default async ({ app, step, assert }) => {
  await step('demo logs in', async () => {
    await app.getByLabel('ユーザー名').fill('demo');
    await app.getByLabel('パスワード').fill('demo');
    await app.getByRole('button', { name: 'ログイン' }).click();
    await app.getByRole('link', { name: '本', exact: true }).first().waitFor();
  });
  await step('the list has the seeds', async () => {
    await app.getByRole('link', { name: '本', exact: true }).first().click();
    await app.getByRole('link', { name: '坊っちゃん' }).waitFor();
  });
  await step('the form opens', async () => {
    await app.locator('.addlink', { hasText: '追加' }).last().click();
    await app.locator('#id_title').waitFor();
  });
  await step('a book is added', async () => {
    await app.locator('#id_title').fill('草枕');
    await app.locator('#id_author').selectOption({ label: '夏目漱石' });
    await app.locator('#id_published').fill('1906');
    await app.locator('input[name=_save]').click();
    await app.locator('.messagelist .success').waitFor();
  });
  await step('it is found', async () => {
    await app.locator('#searchbar').fill('草枕');
    await app.locator('#changelist-search input[type=submit]').click();
    await app.getByText('結果 1').waitFor();
    assert.equal(await app.locator('#result_list tbody tr').count(), 1);
  });
};
