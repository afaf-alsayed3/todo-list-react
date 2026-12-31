# مهامي — Todo List لشرح الـ State

التشغيل: `npm install` ثم `npm run dev`

## شجرة المكونات
App ← Stats ، TaskForm ، TaskFilters ، TaskList ← TaskItem

## خريطة الـ State
| الحالة | النوع | مكانها | لماذا هناك |
|---|---|---|---|
| todos | Array of Objects | App | أكثر من مكوّن يحتاجها |
| filter, search | String | App | تؤثر على القائمة |
| editingId | null / Number | App | تعديل مهمة واحدة فقط |
| backup | null / Array | App | التراجع عن الحذف |
| dark | Boolean | App | مظهر الصفحة كلها |
| form | Object | TaskForm | تخص النموذج وحده |
| error | String | TaskForm | تخص النموذج وحده |
| draft | String | TaskItem | مسودة قبل الحفظ |

غير مخزّنة (مشتقة): visibleTodos ، doneCount ، percent
